/**
 * POST /api/estimate/parse — 짐 상황 문장 → 견적기 입력값 (AI, 6-A)
 *
 * 요청: { text: string }
 * 응답: { ok: true, result: ParsedEstimate, masked: { phone, address } }
 *     | { ok: false, error, message }   ← message 는 화면에 그대로 보여 줄 대체 문구
 *
 * 순서: 키·IP 제한·크기(guard) → 입력 길이 → 전화번호·주소 가리기 → 하루 상한 → AI(구조화 출력) → zod 검증 → 목록 밖 값 버림
 * 가격은 돌려주지 않는다 (화면이 calc() 로 계산). 원문 입력은 로그에 남기지 않는다.
 */
import { AI_TIMEOUT_MS, aiErrorResponse, aiFail, consumeQuota, guardAiRequest } from '@/lib/ai/guard';
import { maskPii } from '@/lib/ai/pii';
import { generateJson } from '@/lib/ai/provider';
import {
  AI_INPUT_MAX,
  AI_INPUT_MIN,
  PARSE_JSON_SCHEMA,
  buildParseSystem,
  parseResponseSchema,
  sanitizeParse,
} from '@/lib/estimate/ai-parse';

export async function POST(request: Request) {
  const guarded = await guardAiRequest(request);
  if ('response' in guarded) return guarded.response;

  const text = typeof guarded.body.text === 'string' ? guarded.body.text.trim() : '';
  if (text.length < AI_INPUT_MIN || text.length > AI_INPUT_MAX) return aiFail('bad_request');

  const masked = maskPii(text);

  const over = await consumeQuota();
  if (over) return over;

  try {
    const raw = await generateJson({
      kind: 'fast',
      system: buildParseSystem(),
      input: masked.text,
      jsonSchema: PARSE_JSON_SCHEMA,
      validate: parseResponseSchema,
      timeoutMs: AI_TIMEOUT_MS,
      maxOutputTokens: 600,
    });
    return Response.json({
      ok: true,
      result: sanitizeParse(raw),
      masked: { phone: masked.phone, address: masked.address },
    });
  } catch (err) {
    return aiErrorResponse(err, 'estimate/parse');
  }
}
