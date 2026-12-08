/**
 * 키(IP 등)당 요청 제한 — 서버 인스턴스 메모리 기준 슬라이딩 윈도우
 * 접수 API(분당 5회)와 AI API(lib/ai/guard.ts)가 함께 쓴다. 이름공간마다 따로 센다.
 *
 * TODO: Vercel 은 인스턴스가 여러 개·수시 교체되므로 정확한 제한이 아니다.
 *       운영 전 Vercel Firewall(Rate Limiting 규칙) 또는 KV/Upstash 기반으로 옮기는 것을 권장.
 * IP 는 제한 판단에만 쓰고 저장·전달하지 않는다.
 */
const MAX_KEYS = 5_000;

export type RateLimitResult = { ok: boolean; retryAfter: number };

export function createRateLimiter({ limit, windowMs }: { limit: number; windowMs: number }) {
  const hits = new Map<string, number[]>();
  return function check(key: string, now: number = Date.now()): RateLimitResult {
    const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
    if (recent.length >= limit) {
      hits.set(key, recent);
      return { ok: false, retryAfter: Math.ceil((windowMs - (now - recent[0])) / 1000) };
    }
    recent.push(now);
    hits.set(key, recent);
    if (hits.size > MAX_KEYS) {
      // 오래된 키 정리 (메모리 보호)
      for (const [k, ts] of hits) if (now - ts[ts.length - 1] >= windowMs) hits.delete(k);
    }
    return { ok: true, retryAfter: 0 };
  };
}

/** 접수 API — IP 당 분당 5회 */
export const rateLimit = createRateLimiter({ limit: 5, windowMs: 60_000 });

/** 요청 IP (x-forwarded-for 첫 값 → x-real-ip) */
export function clientIp(request: Request): string {
  const fwd = request.headers.get('x-forwarded-for');
  return fwd?.split(',')[0]?.trim() || request.headers.get('x-real-ip') || 'unknown';
}
