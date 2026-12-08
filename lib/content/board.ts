/**
 * 게시판 데이터 계층 — 화면은 이 함수들만 호출한다.
 * 지금은 content/board/*.json 을 읽고, 나중에 CMS 로 바꿀 때는 이 파일 안쪽만 교체한다.
 *
 * 캐시: 'use cache' + cacheLife('days') + cacheTag(게시판 이름).
 * CMS 웹훅이 생기면 Route Handler 에서 revalidateTag('notice') 처럼 무효화한다.
 */
import { cacheLife, cacheTag } from 'next/cache';
import eventsJson from '@/content/board/events.json';
import noticesJson from '@/content/board/notices.json';
import { COMPANY } from '@/lib/company';
import type { BoardCta, BoardEvent, Notice } from './types';

/** 최신순 (같은 날짜면 id 큰 순) */
const byDateDesc = <T extends { id: string }>(date: (x: T) => string) => (a: T, b: T) =>
  date(b).localeCompare(date(a)) || b.id.localeCompare(a.id);

/**
 * 데이터 파일 속 링크 약속어 → 실제 주소 (회사 정보는 lib/company.ts 한 곳에서만 관리)
 * - "@kakao": 카카오톡 상담, "@phone": 대표번호
 */
function resolveCta(cta: BoardCta | undefined): BoardCta | undefined {
  if (!cta) return undefined;
  if (cta.href === '@kakao') return { ...cta, href: COMPANY.kakao, external: true };
  if (cta.href === '@phone') return { ...cta, href: COMPANY.phoneHref, external: false };
  return cta;
}

/* ---------- 공지사항 ---------- */
export async function getNotices(): Promise<Notice[]> {
  'use cache';
  cacheLife('days');
  cacheTag('notice');
  return (noticesJson as Notice[]).slice().sort(byDateDesc((n) => n.date));
}

export async function getNotice(id: string): Promise<Notice | null> {
  'use cache';
  cacheLife('days');
  cacheTag('notice', `notice:${id}`);
  return (noticesJson as Notice[]).find((n) => n.id === id) ?? null;
}

/* ---------- 이벤트 ---------- */
export async function getEvents(): Promise<BoardEvent[]> {
  'use cache';
  cacheLife('days');
  cacheTag('event');
  return (eventsJson as BoardEvent[])
    .map((e) => ({ ...e, cta: resolveCta(e.cta) }))
    .sort(byDateDesc((e) => e.startDate));
}

export async function getEvent(id: string): Promise<BoardEvent | null> {
  'use cache';
  cacheLife('days');
  cacheTag('event', `event:${id}`);
  const e = (eventsJson as BoardEvent[]).find((x) => x.id === id);
  return e ? { ...e, cta: resolveCta(e.cta) } : null;
}
