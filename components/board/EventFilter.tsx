'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { createContext, use, useEffect, useState, type ReactNode } from 'react';
import { EVENT_UI } from '@/content/board/ui';

/**
 * 이벤트 진행 상태 — 오늘 날짜는 캐시·프리렌더 밖(브라우저)에서만 읽는다.
 * 첫 렌더(프리렌더 HTML)에서는 모든 카드를 배지 없이 보여 주고, 마운트 후 탭에 맞게 거른다.
 */
export type EventStatus = 'upcoming' | 'ongoing' | 'ended';
type Tab = 'ongoing' | 'ended';

/** 브라우저 현지 날짜 'YYYY-MM-DD' */
function localToday(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function eventStatus(start: string, end: string, today: string): EventStatus {
  if (today < start) return 'upcoming';
  if (today > end) return 'ended';
  return 'ongoing';
}

/** 진행 중 탭에는 예정 이벤트도 함께 보인다 */
const inTab = (s: EventStatus, tab: Tab) => (tab === 'ended' ? s === 'ended' : s !== 'ended');

function useToday() {
  const [today, setToday] = useState<string | null>(null);
  useEffect(() => setToday(localToday()), []);
  return today;
}

const FilterContext = createContext<{ tab: Tab; today: string | null }>({ tab: 'ongoing', today: null });

type Period = { id: string; startDate: string; endDate: string };

/** 진행 중 / 종료 탭 (?tab=ended) + 아래 카드들의 표시 여부 */
export function EventFilter({ path, items, children }: { path: string; items: readonly Period[]; children: ReactNode }) {
  const tab: Tab = useSearchParams().get('tab') === 'ended' ? 'ended' : 'ongoing';
  const today = useToday();
  const visible = today ? items.filter((i) => inTab(eventStatus(i.startDate, i.endDate, today), tab)).length : items.length;

  return (
    <FilterContext value={{ tab, today }}>
      <EventTabs path={path} current={tab} />
      {children}
      {today && visible === 0 && (
        <div className="mt-8 rounded-3xl border border-dashed border-ink/15 bg-white px-6 py-16 text-center">
          <p className="font-serif text-lg font-bold">{tab === 'ended' ? EVENT_UI.emptyEnded : EVENT_UI.emptyOngoing}</p>
          <p className="mt-2 text-[14px] text-ink-700/80">{EVENT_UI.emptyDesc}</p>
        </div>
      )}
    </FilterContext>
  );
}

/** 탭 링크 (Suspense 대체 화면에서도 같은 모양으로 쓴다) */
export function EventTabs({ path, current }: { path: string; current: Tab | null }) {
  const tabs: { value: Tab; href: string }[] = [
    { value: 'ongoing', href: path },
    { value: 'ended', href: `${path}?tab=ended` },
  ];
  return (
    <nav aria-label={EVENT_UI.tabsLabel}>
      <ul className="flex gap-2">
        {tabs.map((t) => {
          const active = t.value === current;
          return (
            <li key={t.value}>
              <Link
                href={t.href}
                aria-current={active ? 'page' : undefined}
                className={`inline-flex rounded-full px-5 py-2.5 text-[14px] font-semibold transition ${
                  active ? 'bg-ink text-white' : 'border border-ink/15 bg-white text-ink-700 hover:border-ink'
                }`}
              >
                {EVENT_UI.tabs[t.value]}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** 카드 한 장 — 현재 탭에 맞지 않으면 숨기고, 맞으면 상태 배지를 얹는다 */
export function EventGate({ startDate, endDate, children }: { startDate: string; endDate: string; children: ReactNode }) {
  const { tab, today } = use(FilterContext);
  const status = today ? eventStatus(startDate, endDate, today) : null;
  if (status && !inTab(status, tab)) return null;
  return (
    <li className="relative">
      {children}
      {status && <StatusPill status={status} className="absolute left-4 top-4" />}
    </li>
  );
}

function StatusPill({ status, className = '' }: { status: EventStatus; className?: string }) {
  const tone = status === 'ended' ? 'bg-ink/70 text-white' : status === 'upcoming' ? 'bg-white text-ink' : 'bg-bronze text-white';
  return (
    <span className={`pointer-events-none inline-flex rounded-full px-3 py-1 text-[12px] font-semibold shadow-sm ${tone} ${className}`}>
      {EVENT_UI.badge[status]}
    </span>
  );
}

/** 상세 페이지용 — 상태 배지 */
export function EventStatusBadge({ startDate, endDate }: { startDate: string; endDate: string }) {
  const today = useToday();
  if (!today) return null;
  return <StatusPill status={eventStatus(startDate, endDate, today)} />;
}

/** 상세 페이지용 — 종료 여부에 따라 보일 내용 (예: 종료 안내 / 참여 CTA) */
export function EventWhen({ startDate, endDate, ended, active }: { startDate: string; endDate: string; ended: ReactNode; active: ReactNode }) {
  const today = useToday();
  if (!today) return <>{active}</>;
  return <>{eventStatus(startDate, endDate, today) === 'ended' ? ended : active}</>;
}
