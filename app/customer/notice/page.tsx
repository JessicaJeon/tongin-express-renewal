import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { Pin } from 'lucide-react';
import PageCta from '@/components/layout/PageCta';
import SubHero from '@/components/layout/SubHero';
import Section from '@/components/sections/Section';
import { BoardEmpty, BoardSearch, CategoryTabs, firstParam, formatDate, Pagination, SampleBadge } from '@/components/board/BoardControls';
import { BOARD_UI, NOTICE_UI } from '@/content/board/ui';
import { getNotices } from '@/lib/content/board';
import { NOTICE_CATEGORIES, type Notice } from '@/lib/content/types';
import { pageMetadata } from '@/lib/nav';

const PATH = '/customer/notice';
const PAGE_SIZE = 10;

export const metadata: Metadata = pageMetadata(PATH);

const CATEGORY_OPTIONS = [
  { value: '', label: BOARD_UI.all },
  { value: '중요', label: BOARD_UI.important },
  ...NOTICE_CATEGORIES.map((c) => ({ value: c, label: c })),
];

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

/** /customer/notice — 공지사항 목록 (?q=&category=&page=) */
export default function Page({ searchParams }: { searchParams: SearchParams }) {
  return (
    <main>
      <SubHero path={PATH} />
      <Section tone="hanji" label={NOTICE_UI.label} title={NOTICE_UI.title}>
        {/* 검색어·페이지는 요청마다 달라서 이 부분만 요청 시점에 그린다 (데이터 자체는 캐시) */}
        <Suspense fallback={<ListSkeleton />}>
          <NoticeBoard searchParams={searchParams} />
        </Suspense>
      </Section>
      <PageCta />
    </main>
  );
}

async function NoticeBoard({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const q = firstParam(sp.q).trim();
  const category = CATEGORY_OPTIONS.some((o) => o.value === firstParam(sp.category)) ? firstParam(sp.category) : '';
  const all = await getNotices();

  const needle = q.toLowerCase();
  const matches = all.filter(
    (n) =>
      (!needle || n.title.toLowerCase().includes(needle)) &&
      (category === '' || (category === '중요' ? n.important : n.category === category)),
  );
  // 중요 공지는 모든 페이지 상단에 고정, 나머지만 페이지로 나눈다
  const pinned = matches.filter((n) => n.important);
  const rest = matches.filter((n) => !n.important);
  const totalPages = Math.max(1, Math.ceil(rest.length / PAGE_SIZE));
  const page = Math.min(Math.max(1, Number.parseInt(firstParam(sp.page), 10) || 1), totalPages);
  const pageItems = rest.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <CategoryTabs path={PATH} label={NOTICE_UI.categoryLabel} options={CATEGORY_OPTIONS} current={category} keep={{ q }} />
        <BoardSearch path={PATH} q={q} hidden={{ category }} />
      </div>

      <p className="mt-8 text-[13.5px] text-ink-700/70" aria-live="polite">
        {BOARD_UI.total(matches.length)}
      </p>

      {matches.length === 0 ? (
        <div className="mt-4">
          <BoardEmpty />
        </div>
      ) : (
        <ul className="mt-4 divide-y divide-ink/10 overflow-hidden rounded-3xl border border-ink/10 bg-white">
          {pinned.map((n) => (
            <NoticeRow key={n.id} notice={n} pinned />
          ))}
          {pageItems.map((n) => (
            <NoticeRow key={n.id} notice={n} />
          ))}
        </ul>
      )}

      <Pagination path={PATH} page={page} totalPages={totalPages} params={{ q, category }} />
    </>
  );
}

function NoticeRow({ notice, pinned }: { notice: Notice; pinned?: boolean }) {
  return (
    <li className={pinned ? 'bg-bronze-pale/40' : undefined}>
      <Link
        href={`${PATH}/${notice.id}`}
        className="group flex flex-col gap-2 px-5 py-5 transition hover:bg-hanji sm:flex-row sm:items-center sm:gap-5 sm:px-7"
      >
        <span className="flex shrink-0 items-center gap-2 sm:w-28">
          {pinned ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-bronze px-2.5 py-1 text-[12px] font-semibold text-white">
              <Pin className="h-3 w-3" aria-hidden="true" />
              {BOARD_UI.important}
            </span>
          ) : (
            <span className="inline-flex rounded-full bg-hanji-deep px-2.5 py-1 text-[12px] font-semibold text-ink-700">{notice.category}</span>
          )}
        </span>
        <span className="flex min-w-0 flex-1 items-center gap-2">
          <span className="truncate text-[15.5px] font-semibold group-hover:text-bronze">{notice.title}</span>
          {notice.sample && <SampleBadge />}
        </span>
        <time dateTime={notice.date} className="shrink-0 text-[13px] text-ink-700/60">
          {formatDate(notice.date)}
        </time>
      </Link>
    </li>
  );
}

function ListSkeleton() {
  return (
    <div aria-busy="true" aria-label={BOARD_UI.loading}>
      <div className="h-10 w-full max-w-md animate-pulse rounded-full bg-ink/5" />
      <div className="mt-12 divide-y divide-ink/10 rounded-3xl border border-ink/10 bg-white">
        {Array.from({ length: 5 }, (_, i) => (
          <div key={i} className="flex items-center gap-5 px-7 py-6">
            <div className="h-6 w-14 animate-pulse rounded-full bg-ink/5" />
            <div className="h-4 flex-1 animate-pulse rounded bg-ink/5" />
          </div>
        ))}
      </div>
    </div>
  );
}
