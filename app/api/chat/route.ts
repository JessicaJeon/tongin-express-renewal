/**
 * POST /api/chat — AI 상담 챗봇 (6-B), 스트리밍 응답
 *
 * 요청: { messages: { role: 'user' | 'assistant', text }[] }  (대화 기록은 브라우저 sessionStorage 에만 있고 매번 함께 보낸다)
 * 응답(성공): NDJSON 스트림 — 한 줄에 하나씩
 *   {"type":"meta","model":"gemini-…","fellBack":false,"pii":false}
 *   {"type":"delta","text":"…"} …
 *   {"type":"done"}   또는 도중 실패 시 {"type":"error","message":"…"}
 * 응답(시작 전 실패): JSON { ok:false, error, message } + 오류 상태 코드
 *
 * 순서: 키·IP 분당 10회·크기(guard) → 형식·500자·20턴 → 전화번호·주소 가리기 → 하루 상한(견적 해석과 공유)
 *       → 지식 문서 + 관련 FAQ → streamChat(기본 모델, 첫 조각 15초 넘거나 실패하면 예비 모델로 1회)
 * 대화 내용은 서버에 저장하지 않으며, 로그에는 오류 종류만 남긴다.
 */
import { z } from 'zod';
import { aiErrorCode, aiFail, aiFailMessage, consumeQuota, guardAiRequest } from '@/lib/ai/guard';
import { faqBlock, getChatKnowledge, pickFaqs } from '@/lib/ai/knowledge';
import { maskPii } from '@/lib/ai/pii';
import { CHAT_LIMITS, buildChatSystem } from '@/lib/ai/prompts/chat';
import { streamChat } from '@/lib/ai/provider';

const bodySchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        // 고객 메시지는 500자, AI 답변(이력)은 넉넉히
        text: z.string().trim().min(1).max(4_000),
      }),
    )
    .min(1)
    .max(CHAT_LIMITS.maxTurns * 2),
});

export async function POST(request: Request) {
  const guarded = await guardAiRequest(request, 'chat');
  if ('response' in guarded) return guarded.response;

  const parsed = bodySchema.safeParse(guarded.body);
  if (!parsed.success) return aiFail('bad_request', undefined, 'chat');
  const history = parsed.data.messages;
  const last = history[history.length - 1];
  const userTurns = history.filter((m) => m.role === 'user');
  if (last.role !== 'user' || last.text.length > CHAT_LIMITS.maxChars || userTurns.length > CHAT_LIMITS.maxTurns) {
    return aiFail('bad_request', undefined, 'chat');
  }

  // 개인정보 가리기 (이력 전체 — 브라우저도 가린 내용만 보관하지만 서버에서 한 번 더)
  let pii = false;
  const messages = history.map((m, i) => {
    if (m.role !== 'user') return m;
    const r = maskPii(m.text);
    if (i === history.length - 1) pii = r.phone || r.address;
    return { ...m, text: r.text };
  });

  const over = await consumeQuota('chat');
  if (over) return over;

  const knowledge = await getChatKnowledge();
  const query = messages
    .filter((m) => m.role === 'user')
    .slice(-2)
    .map((m) => m.text)
    .join(' ');
  const faqs = pickFaqs(knowledge.faqs, query);
  const system = buildChatSystem([knowledge.core, faqBlock(faqs)].filter(Boolean).join('\n\n'));
  if (process.env.NODE_ENV !== 'production') console.info(`[ai] chat 지식 ${system.length}자 · FAQ ${faqs.map((f) => f.id).join(',') || '없음'}`);

  // 출력 한도는 넉넉히: 3.x flash 는 내부 추론에도 토큰을 써서 한도가 작으면 답이 잘린다 (2026-12-08 측정: 300 → 27자)
  let chat;
  try {
    chat = await streamChat({ system, messages, signal: request.signal, firstChunkMs: 15_000, totalMs: 60_000, maxOutputTokens: 2048 });
  } catch (err) {
    return aiFail(aiErrorCode(err, 'chat'), undefined, 'chat');
  }

  const enc = new TextEncoder();
  const line = (o: unknown) => enc.encode(`${JSON.stringify(o)}\n`);
  const { model, fellBack, chunks } = chat;

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      controller.enqueue(line({ type: 'meta', model, fellBack, pii }));
      try {
        for await (const text of chunks) controller.enqueue(line({ type: 'delta', text }));
        controller.enqueue(line({ type: 'done' }));
      } catch (err) {
        if (!request.signal.aborted) controller.enqueue(line({ type: 'error', message: aiFailMessage(aiErrorCode(err, 'chat stream'), 'chat') }));
      } finally {
        controller.close();
      }
    },
    cancel() {
      void chunks.return(undefined);
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'application/x-ndjson; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Accel-Buffering': 'no',
    },
  });
}
