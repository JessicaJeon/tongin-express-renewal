/**
 * AI API 공통 보호 — 키 확인 · IP 당 요청 제한 · 사이트 전체 하루 상한 · 입력 길이 · 오류 시 대체 문구
 * (타임아웃은 provider 호출에 넘긴다: AI_TIMEOUT_MS)
 */
import 'server-only';
import { AI_FALLBACK } from '@/content/ai/estimator';
import { clientIp, createRateLimiter } from '@/lib/rate-limit';
import { isAiEnabled } from './client';
import { AiError } from './provider';
import { consumeDailyQuota } from './usage';

/** AI API — IP 당 분당 5회 (접수 API 와 따로 센다) */
const aiRateLimit = createRateLimiter({ limit: 5, windowMs: 60_000 });

/** 2026-12 측정: flash-lite 응답이 0.8~10초로 들쭉날쭉해 15초로 둔다 */
export const AI_TIMEOUT_MS = 15_000;
export const AI_MAX_BODY = 4_000;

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

const MESSAGE: Record<AiFailCode, string> = {
  disabled: AI_FALLBACK.default,
  rate_limited: AI_FALLBACK.rateLimited,
  daily_limit: AI_FALLBACK.dailyLimit,
  bad_request: AI_FALLBACK.default,
  invalid: AI_FALLBACK.invalid,
  timeout: AI_FALLBACK.default,
  upstream: AI_FALLBACK.default,
};

/** 실패 응답 — 화면에 그대로 보여 줄 대체 문구(message) 포함 */
export function aiFail(code: AiFailCode, headers?: HeadersInit): Response {
  return Response.json({ ok: false, error: code, message: MESSAGE[code] }, { status: STATUS[code], headers });
}

/** provider 오류 → 실패 응답 (원문 입력은 로그에 남기지 않는다) */
export function aiErrorResponse(err: unknown, route: string): Response {
  const code: AiFailCode =
    err instanceof AiError ? (err.code === 'invalid_output' ? 'invalid' : err.code === 'disabled' ? 'disabled' : err.code) : 'upstream';
  console.error(`[ai] ${route} 실패 (${code}):`, err instanceof Error ? err.message : err);
  return aiFail(code);
}

/**
 * 요청 앞단 검사 — 통과하면 JSON 본문, 막히면 Response
 * 하루 상한은 실제 AI 를 부르기 직전에 consumeQuota() 로 따로 쓴다 (입력 오류로 상한이 줄지 않도록)
 */
export async function guardAiRequest(request: Request): Promise<{ body: Record<string, unknown> } | { response: Response }> {
  if (!isAiEnabled()) return { response: aiFail('disabled') };
  const limit = aiRateLimit(clientIp(request));
  if (!limit.ok) return { response: aiFail('rate_limited', { 'Retry-After': String(limit.retryAfter) }) };
  const raw = await request.text();
  if (raw.length > AI_MAX_BODY) return { response: aiFail('bad_request') };
  try {
    const body: unknown = JSON.parse(raw);
    if (!body || typeof body !== 'object' || Array.isArray(body)) throw new Error('not an object');
    return { body: body as Record<string, unknown> };
  } catch {
    return { response: aiFail('bad_request') };
  }
}

export async function consumeQuota(): Promise<Response | null> {
  return (await consumeDailyQuota()) ? null : aiFail('daily_limit');
}
