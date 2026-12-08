/**
 * 사이트 전체 하루 AI 호출 상한 (AI_DAILY_LIMIT, 기본 500) — 비용 보호용
 *
 * 저장소를 UsageStore 인터페이스로 분리해 두었다. 지금은 서버 메모리(memoryStore)로 센다.
 * TODO(한계): Vercel 은 서버 인스턴스가 여러 개이고 수시로 교체되므로, 메모리 카운트는
 *   인스턴스마다 따로 세어지고 재시작 시 0 으로 돌아간다 → '대략적인' 상한일 뿐 정확하지 않다.
 *   정확히 세야 하면 KV(Upstash Redis 등)용 UsageStore 를 구현해 store 만 바꾼다 (INCR + 만료 1일).
 */
export interface UsageStore {
  /** key 의 값을 1 늘리고 늘린 뒤 값을 돌려준다 (key 는 날짜별로 달라진다) */
  increment(key: string): Promise<number>;
}

function memoryStore(): UsageStore {
  const counts = new Map<string, number>();
  return {
    async increment(key) {
      // 지난 날짜 키 정리
      for (const k of counts.keys()) if (k !== key) counts.delete(k);
      const n = (counts.get(key) ?? 0) + 1;
      counts.set(key, n);
      return n;
    },
  };
}

const store: UsageStore = memoryStore();

const DEFAULT_DAILY_LIMIT = 500;

export function dailyLimit(): number {
  const n = Number.parseInt(process.env.AI_DAILY_LIMIT ?? '', 10);
  return Number.isFinite(n) && n > 0 ? n : DEFAULT_DAILY_LIMIT;
}

/** 한국 날짜 기준 하루 */
function dayKey(now: Date): string {
  return `ai:${new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Seoul' }).format(now)}`;
}

/** 오늘 호출 1회를 쓰고, 상한 안이면 true */
export async function consumeDailyQuota(now: Date = new Date()): Promise<boolean> {
  const used = await store.increment(dayKey(now));
  return used <= dailyLimit();
}
