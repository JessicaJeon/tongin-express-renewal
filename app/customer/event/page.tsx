import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { CalendarDays } from 'lucide-react';
import PageCta from '@/components/layout/PageCta';
import SubHero from '@/components/layout/SubHero';
import Section from '@/components/sections/Section';
import { formatDate, SampleBadge } from '@/components/board/BoardControls';
import { EventFilter, EventGate, EventTabs } from '@/components/board/EventFilter';
import SiteImage from '@/components/ui/SiteImage';
import { EVENT_UI } from '@/content/board/ui';
import { getEvents } from '@/lib/content/board';
import type { BoardEvent } from '@/lib/content/types';
import { pageMetadata } from '@/lib/nav';

const PATH = '/customer/event';

export const metadata: Metadata = pageMetadata(PATH);

const GRID = 'mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3';

/** /customer/event — 이벤트 목록 (진행 중 / 종료 탭: ?tab=ended) */
export default async function Page() {
  const events = await getEvents();
  const cards = events.map((e) => ({ e, card: <EventCard event={e} /> }));

  return (
    <main>
      <SubHero path={PATH} />
      <Section tone="hanji" label={EVENT_UI.label} title={EVENT_UI.title}>
        {/* 탭은 URL(?tab=) 기준 → 클라이언트에서 읽으므로 Suspense. 대체 화면은 전체 카드(검색 노출용) */}
        <Suspense
          fallback={
            <>
              <EventTabs path={PATH} current={null} />
              <ul className={GRID}>
                {cards.map(({ e, card }) => (
                  <li key={e.id}>{card}</li>
                ))}
              </ul>
            </>
          }
        >
          <EventFilter path={PATH} items={events.map(({ id, startDate, endDate }) => ({ id, startDate, endDate }))}>
            <ul className={GRID}>
              {cards.map(({ e, card }) => (
                <EventGate key={e.id} startDate={e.startDate} endDate={e.endDate}>
                  {card}
                </EventGate>
              ))}
            </ul>
          </EventFilter>
        </Suspense>
      </Section>
      <PageCta />
    </main>
  );
}

function EventCard({ event }: { event: BoardEvent }) {
  return (
    <Link
      href={`${PATH}/${event.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink/10 bg-white transition duration-300 hover:-translate-y-1 hover:border-bronze/40 hover:shadow-soft"
    >
      <SiteImage
        image={{ src: event.thumbnail.src, alt: event.thumbnail.alt, label: event.title, ratio: '16/9' }}
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
      />
      <div className="flex flex-1 flex-col p-6">
        <p className="flex items-center gap-1.5 text-[12.5px] font-medium text-ink-700/80">
          <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="sr-only">{EVENT_UI.period}</span>
          <time dateTime={event.startDate}>{formatDate(event.startDate)}</time> ~ <time dateTime={event.endDate}>{formatDate(event.endDate)}</time>
        </p>
        <h3 className="mt-3 flex items-start gap-2 font-serif text-lg font-bold leading-snug group-hover:text-bronze">
          <span>{event.title}</span>
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-[14px] leading-relaxed text-ink-700/80">{event.summary}</p>
        {event.sample && (
          <div className="mt-4">
            <SampleBadge />
          </div>
        )}
      </div>
    </Link>
  );
}
