/**
 * 키(IP 등)당 요청 제한 — 슬라이딩 윈도우. 접수 API(분당 5회)와 AI API(lib/ai/guard.ts)가 함께 쓴다.
 *
 * 저장소를 RateLimitStore 인터페이스로 분리해 두었다 (lib/ai/usage.ts 의 UsageStore 와 같은 방식).
 * 지금은 서버 메모리(memoryStore)로 센다.
 * TODO(한계): Vercel 은 인스턴스가 여러 개·수시 교체되므로 메모리 카운트는 정확한 제한이 아니다.
 *   1차 방어는 Vercel Firewall 요청 제한 규칙(docs/deploy-vercel.md), 정확히 세야 하면
 *   KV(Upstash Redis 등)용 RateLimitStore 를 구현해 createRateLimiter 의 store 만 바꾼다.
 * IP 는 제한 판단에만 쓰고 저장·전달하지 않는다 (KV 로 옮기면 해시값을 키로 쓸 것).
 */
const MAX_KEYS = 5_000;

export type RateLimitResult = { ok: boolean; retryAfter: number };

export interface RateLimitStore {
  /** key 로 요청 한 번을 기록하고, windowMs 안의 요청이 limit 을 넘었는지 돌려준다 */
  hit(key: string, opts: { limit: number; windowMs: number; now: number }): Promise<RateLimitResult>;
}

export function memoryStore(): RateLimitStore {
  const hits = new Map<string, number[]>();
  return {
    async hit(key, { limit, windowMs, now }) {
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
    },
  };
}

export function createRateLimiter({ limit, windowMs, store = memoryStore() }: { limit: number; windowMs: number; store?: RateLimitStore }) {
  return function check(key: string, now: number = Date.now()): Promise<RateLimitResult> {
    return store.hit(key, { limit, windowMs, now });
  };
}

/** 접수 API — IP 당 분당 5회 */
export const rateLimit = createRateLimiter({ limit: 5, windowMs: 60_000 });

/** 요청 IP (x-forwarded-for 첫 값 → x-real-ip) */
export function clientIp(request: Request): string {
  const fwd = request.headers.get('x-forwarded-for');
  return fwd?.split(',')[0]?.trim() || request.headers.get('x-real-ip') || 'unknown';
}
