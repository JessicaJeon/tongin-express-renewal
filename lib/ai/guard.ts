/**
 * AI API 공통 보호 — 키 확인 · IP 당 요청 제한 · 사이트 전체 하루 상한 · 입력 크기 · 오류 시 대체 문구
 * scope 별로 제한·문구가 다르다: estimate(6-A 견적 해석) · chat(6-B 챗봇)
 * (타임아웃은 provider 호출에 넘긴다)
 */
import 'server-only';
import { CHAT_FALLBACK } from '@/content/ai/chat';
import { AI_FALLBACK } from '@/content/ai/estimator';
import { clientIp, createRateLimiter } from '@/lib/rate-limit';
import { isAiEnabled } from './client';
import { AiError } from './provider';
import { consumeDailyQuota } from './usage';

export type AiScope = 'estimate' | 'chat';

/** IP 당 분당 횟수 — 견적 해석 5회, 챗봇 10회 (서로 따로 센다) */
const LIMITERS: Record<AiScope, ReturnType<typeof createRateLimiter>> = {
  estimate: createRateLimiter({ limit: 5, windowMs: 60_000 }),
  chat: createRateLimiter({ limit: 10, windowMs: 60_000 }),
};

/** 요청 본문 최대 크기 (챗봇은 대화 이력 포함) */
const MAX_BODY: Record<AiScope, number> = { estimate: 4_000, chat: 40_000 };

/** 2026-12 측정: flash-lite 응답이 0.8~10초로 들쭉날쭉해 15초로 둔다 */
export const AI_TIMEOUT_MS = 15_000;

export type AiFailCode = 'disabled' | 'rate_limited' | 'daily_limit' | 'bad_request' | 'invalid' | 'timeout' | 'upstream';

const STATUS: Record<AiFailCode, number> = {
  disabled: 503,
  rate_limited: 429,
  daily_limit: 429,
  bad_request: 400,
  invalid: 422,
  timeout: 504,
  upstream: 502,
};

const MESSAGE: Record<AiScope, Record<AiFailCode, string>> = {
  estimate: {
    disabled: AI_FALLBACK.default,
    rate_limited: AI_FALLBACK.rateLimited,
    daily_limit: AI_FALLBACK.dailyLimit,
    bad_request: AI_FALLBACK.default,
    invalid: AI_FALLBACK.invalid,
    timeout: AI_FALLBACK.default,
    upstream: AI_FALLBACK.default,
  },
  chat: {
    disabled: CHAT_FALLBACK.default,
    rate_limited: CHAT_FALLBACK.rateLimited,
    daily_limit: CHAT_FALLBACK.dailyLimit,
    bad_request: CHAT_FALLBACK.default,
    invalid: CHAT_FALLBACK.default,
    timeout: CHAT_FALLBACK.default,
    upstream: CHAT_FALLBACK.default,
  },
};

export function aiFailMessage(code: AiFailCode, scope: AiScope = 'estimate'): string {
  return MESSAGE[scope][code];
}

/** 실패 응답 — 화면에 그대로 보여 줄 대체 문구(message) 포함 */
export function aiFail(code: AiFailCode, headers?: HeadersInit, scope: AiScope = 'estimate'): Response {
  return Response.json({ ok: false, error: code, message: aiFailMessage(code, scope) }, { status: STATUS[code], headers });
}

/** provider 오류 → 실패 코드 (원문 입력은 로그에 남기지 않는다) */
export function aiErrorCode(err: unknown, route: string): AiFailCode {
  const code: AiFailCode =
    err instanceof AiError ? (err.code === 'invalid_output' ? 'invalid' : err.code === 'disabled' ? 'disabled' : err.code) : 'upstream';
  console.error(`[ai] ${route} 실패 (${code}):`, err instanceof Error ? err.message.slice(0, 200) : err);
  return code;
}

export function aiErrorResponse(err: unknown, route: string, scope: AiScope = 'estimate'): Response {
  return aiFail(aiErrorCode(err, route), undefined, scope);
}

/**
 * 요청 앞단 검사 — 통과하면 JSON 본문, 막히면 Response
 * 하루 상한은 실제 AI 를 부르기 직전에 consumeQuota() 로 따로 쓴다 (입력 오류로 상한이 줄지 않도록)
 */
export async function guardAiRequest(request: Request, scope: AiScope = 'estimate'): Promise<{ body: Record<string, unknown> } | { response: Response }> {
  if (!isAiEnabled()) return { response: aiFail('disabled', undefined, scope) };
  const limit = await LIMITERS[scope](clientIp(request));
  if (!limit.ok) return { response: aiFail('rate_limited', { 'Retry-After': String(limit.retryAfter) }, scope) };
  const raw = await request.text();
  if (raw.length > MAX_BODY[scope]) return { response: aiFail('bad_request', undefined, scope) };
  try {
    const body: unknown = JSON.parse(raw);
    if (!body || typeof body !== 'object' || Array.isArray(body)) throw new Error('not an object');
    return { body: body as Record<string, unknown> };
  } catch {
    return { response: aiFail('bad_request', undefined, scope) };
  }
}

/** 사이트 전체 하루 상한 1회 차감 (견적 해석·챗봇 공유) */
export async function consumeQuota(scope: AiScope = 'estimate'): Promise<Response | null> {
  return (await consumeDailyQuota()) ? null : aiFail('daily_limit', undefined, scope);
}
