/**
 * AI 공급자 감싸기 — 화면·API 코드는 이 파일의 generateJson() / streamChat() 두 함수만 부른다.
 * 다른 AI(Claude 등)로 바꿀 때는 이 파일(과 lib/ai/client.ts)만 고치면 된다.
 *
 * 현재 구현: Google Gemini — Interactions API (ai.interactions.create)
 *   2026-12 Google AI 문서 기준 "As of June 2026, it is Generally Available" 인 정식 방식.
 *   (generateContent 는 문서상 'legacy, fully supported')
 *   store: false — 고객 입력을 Google 서버에 대화 기록으로 남기지 않는다 (상태 없는 호출, 대화 이력은 매번 직접 보낸다)
 */
import 'server-only';
import type { z } from 'zod';
import { aiModels, geminiClient, type AiModelKind } from './client';

export type AiErrorCode = 'disabled' | 'timeout' | 'upstream' | 'invalid_output';

export class AiError extends Error {
  constructor(
    readonly code: AiErrorCode,
    message: string,
  ) {
    super(message);
    this.name = 'AiError';
  }
}

const DEFAULT_TIMEOUT_MS = 10_000;

/**
 * 신호가 끊기면 즉시 거절 — SDK 의 signal 은 응답 헤더 이후 본문 대기까지는 끊지 못하는 경우가 있어
 * (2026-12-08 측정: 15초 제한에 20초 소요) 제한 시간을 확실히 지키도록 한 번 더 감싼다.
 */
function untilAborted<T>(promise: Promise<T>, signal: AbortSignal): Promise<T> {
  if (signal.aborted) return Promise.reject(new DOMException('aborted', 'TimeoutError'));
  return new Promise<T>((resolve, reject) => {
    const onAbort = () => reject(new DOMException('The operation was aborted due to timeout', 'TimeoutError'));
    signal.addEventListener('abort', onAbort, { once: true });
    promise.then(
      (v) => {
        signal.removeEventListener('abort', onAbort);
        resolve(v);
      },
      (e) => {
        signal.removeEventListener('abort', onAbort);
        reject(e);
      },
    );
  });
}

function toAiError(err: unknown): AiError {
  if (err instanceof AiError) return err;
  const msg = err instanceof Error ? err.message : String(err);
  if (/GEMINI_API_KEY/.test(msg)) return new AiError('disabled', msg);
  if (err instanceof Error && (err.name === 'AbortError' || err.name === 'TimeoutError' || /timed? ?out|abort/i.test(msg))) {
    return new AiError('timeout', msg);
  }
  return new AiError('upstream', msg);
}

/* ---------------------------------------------------------
   generateJson — 구조화 출력(JSON 스키마) + zod 재검증
--------------------------------------------------------- */

export type JsonRequest<T> = {
  /** 'fast'(AI_MODEL_FAST) | 'chat'(AI_MODEL_CHAT) */
  kind?: AiModelKind;
  system: string;
  input: string;
  /** 모델에 주는 응답 JSON 스키마 (구조화 출력). 길이 제한 등 일부 키워드는 모델이 강제하지 않으므로 validate 로 다시 검사 */
  jsonSchema: Record<string, unknown>;
  /** 응답 검증 (통과하지 못하면 invalid_output) */
  validate: z.ZodType<T>;
  timeoutMs?: number;
  maxOutputTokens?: number;
};

/** 일시적 과부하(503 "high demand")인지 */
const isOverloaded = (err: unknown) => err instanceof Error && /\b503\b|high demand|overloaded|UNAVAILABLE/i.test(err.message);
const RETRY_DELAY_MS = 600;
/** 재시도는 남은 시간이 이만큼 있을 때만 */
const RETRY_MIN_REMAINING_MS = 4_000;
/** 대체 모델이 있을 때 첫 모델에 주는 시간 비율 (느리면 끊고 대체 모델로) */
const FIRST_ATTEMPT_SHARE = 0.6;

export async function generateJson<T>(req: JsonRequest<T>): Promise<T> {
  const timeoutMs = req.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  const deadline = Date.now() + timeoutMs;
  // 전체 제한 시간 하나로 묶는다 (재시도를 포함해도 timeoutMs 를 넘지 않음)
  const overall = AbortSignal.timeout(timeoutMs);
  const models = aiModels(req.kind ?? 'fast');
  // 과부하·지연 시: 다음 모델이 있으면 그 모델로, 없으면 같은 모델로 한 번만 더 (최대 2회 시도)
  const hasFallback = models.length > 1;
  const plan = hasFallback ? models.slice(0, 2) : [models[0], models[0]];
  let text: string | undefined;
  for (let attempt = 0; ; attempt++) {
    // 첫 시도는 대체 모델이 있으면 전체 시간의 60%만 쓴다
    const firstCap = attempt === 0 && hasFallback ? AbortSignal.timeout(Math.round(timeoutMs * FIRST_ATTEMPT_SHARE)) : null;
    const signal = firstCap ? AbortSignal.any([overall, firstCap]) : overall;
    try {
      const ai = geminiClient();
      const interaction = await untilAborted(
        ai.interactions.create(
          {
            model: plan[attempt],
            system_instruction: req.system,
            input: req.input,
            store: false,
            response_format: {
              type: 'text',
              mime_type: 'application/json',
              schema: req.jsonSchema,
            },
            // thinking_level 은 지정하지 않는다 (모델마다 지원 값이 달라 AI_MODEL_* 교체 시 400 이 날 수 있음)
            generation_config: {
              max_output_tokens: req.maxOutputTokens ?? 800,
            },
          },
          { signal, retries: { strategy: 'none' } },
        ),
        signal,
      );
      text = interaction.output_text;
      break;
    } catch (err) {
      // 일시적 과부하이거나 첫 모델이 너무 느리면, 시간이 남아 있을 때 한 번만 다시 시도
      const slow = firstCap?.aborted && !overall.aborted;
      if (attempt === 0 && (isOverloaded(err) || slow) && deadline - Date.now() > RETRY_MIN_REMAINING_MS) {
        console.warn(`[ai] ${plan[0]} ${slow ? '지연' : '과부하'} → ${plan[1]} 로 다시 시도`);
        if (plan[1] === plan[0]) await new Promise((r) => setTimeout(r, RETRY_DELAY_MS));
        continue;
      }
      throw toAiError(err);
    }
  }
  if (!text) throw new AiError('invalid_output', '빈 응답');
  let json: unknown;
  try {
    json = JSON.parse(text);
  } catch {
    throw new AiError('invalid_output', 'JSON 아님');
  }
  const parsed = req.validate.safeParse(json);
  if (!parsed.success) throw new AiError('invalid_output', parsed.error.issues.map((i) => i.message).join('; '));
  return parsed.data;
}

/* ---------------------------------------------------------
   streamChat — 대화 이력을 받아 답변을 조각(text)으로 흘려준다 (6-B 챗봇)
   혼잡 대응: 첫 조각이 firstChunkMs(기본 15초) 안에 오지 않거나 오류(503 등)면 중단하고
   예비 모델(AI_MODEL_CHAT_FALLBACK)로 1회 다시 시도한다. 첫 조각을 받은 뒤에는 모델을 바꾸지 않는다.
--------------------------------------------------------- */

export type ChatMessage = { role: 'user' | 'assistant'; text: string };

export type ChatRequest = {
  kind?: AiModelKind;
  system: string;
  messages: ChatMessage[];
  /** 첫 조각 대기 한도 (넘으면 예비 모델로) */
  firstChunkMs?: number;
  /** 답변 전체 한도 */
  totalMs?: number;
  maxOutputTokens?: number;
  /** 사용자가 연결을 끊으면 중단 */
  signal?: AbortSignal;
};

export type ChatStream = {
  /** 실제로 답한 모델 */
  model: string;
  /** 예비 모델로 넘어갔는지 */
  fellBack: boolean;
  chunks: AsyncGenerator<string>;
};

type SseEvent = { event_type: string; delta?: { type: string; text?: string }; error?: { message?: string } };

/** 이벤트 흐름에서 다음 텍스트 조각 (없으면 null) */
async function nextText(it: AsyncIterator<SseEvent>): Promise<string | null> {
  for (;;) {
    const { value, done } = await it.next();
    if (done) return null;
    if (value.event_type === 'step.delta' && value.delta?.type === 'text' && value.delta.text) return value.delta.text;
    if (value.event_type === 'error') throw new AiError('upstream', value.error?.message ?? 'stream error');
  }
}

export async function streamChat(req: ChatRequest): Promise<ChatStream> {
  const models = aiModels(req.kind ?? 'chat').slice(0, 2);
  const firstChunkMs = req.firstChunkMs ?? 15_000;
  const totalMs = req.totalMs ?? 60_000;
  let lastErr: unknown;

  for (let i = 0; i < models.length; i++) {
    const model = models[i];
    const ctrl = new AbortController();
    const abort = () => ctrl.abort(new DOMException('aborted', 'AbortError'));
    req.signal?.addEventListener('abort', abort, { once: true });
    const firstTimer = setTimeout(() => ctrl.abort(new DOMException('first chunk timeout', 'TimeoutError')), firstChunkMs);
    const totalTimer = setTimeout(() => ctrl.abort(new DOMException('total timeout', 'TimeoutError')), totalMs);
    const cleanup = () => {
      clearTimeout(firstTimer);
      clearTimeout(totalTimer);
      req.signal?.removeEventListener('abort', abort);
    };

    try {
      const ai = geminiClient();
      const stream = await untilAborted(
        ai.interactions.create(
          {
            model,
            system_instruction: req.system,
            input: req.messages.map((m) => ({
              type: m.role === 'user' ? ('user_input' as const) : ('model_output' as const),
              content: [{ type: 'text' as const, text: m.text }],
            })),
            store: false,
            stream: true,
            generation_config: { max_output_tokens: req.maxOutputTokens ?? 1024 },
          },
          { signal: ctrl.signal, retries: { strategy: 'none' } },
        ),
        ctrl.signal,
      );
      const it = (stream as AsyncIterable<SseEvent>)[Symbol.asyncIterator]();
      const first = await untilAborted(nextText(it), ctrl.signal);
      clearTimeout(firstTimer);
      if (first === null) throw new AiError('invalid_output', '빈 응답');

      const chunks = (async function* () {
        try {
          yield first;
          for (;;) {
            const t = await untilAborted(nextText(it), ctrl.signal);
            if (t === null) break;
            yield t;
          }
        } catch (err) {
          throw toAiError(err);
        } finally {
          cleanup();
          void it.return?.();
        }
      })();
      return { model, fellBack: i > 0, chunks };
    } catch (err) {
      cleanup();
      lastErr = err;
      if (req.signal?.aborted) break; // 사용자가 떠남
      if (i < models.length - 1) console.warn(`[ai] chat ${model} 실패(${err instanceof Error ? err.message.slice(0, 80) : err}) → ${models[i + 1]} 로 다시 시도`);
    }
  }
  throw toAiError(lastErr);
}
