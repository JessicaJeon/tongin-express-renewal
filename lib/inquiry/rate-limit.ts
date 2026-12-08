/**
 * IP 당 요청 제한 (분당 5회) — 서버 인스턴스 메모리 기준 슬라이딩 윈도우
 *
 * TODO: Vercel 은 인스턴스가 여러 개·수시 교체되므로 정확한 제한이 아니다.
 *       운영 전 Vercel Firewall(Rate Limiting 규칙) 또는 KV/Upstash 기반으로 옮기는 것을 권장.
 * IP 는 제한 판단에만 쓰고 저장·전달하지 않는다.
 */
const WINDOW_MS = 60_000;
const LIMIT = 5;
const MAX_KEYS = 5_000;

const hits = new Map<string, number[]>();

export function rateLimit(key: string, now: number = Date.now()): { ok: boolean; retryAfter: number } {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= LIMIT) {
    hits.set(key, recent);
    return { ok: false, retryAfter: Math.ceil((WINDOW_MS - (now - recent[0])) / 1000) };
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > MAX_KEYS) {
    // 오래된 키 정리 (메모리 보호)
    for (const [k, ts] of hits) if (now - ts[ts.length - 1] >= WINDOW_MS) hits.delete(k);
  }
  return { ok: true, retryAfter: 0 };
}
