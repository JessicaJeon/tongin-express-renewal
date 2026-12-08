import type { Metadata } from 'next';
import { Suspense } from 'react';
import PageCta from '@/components/layout/PageCta';
import SubHero from '@/components/layout/SubHero';
import { FaqJsonLd } from '@/components/sections/FaqAccordion';
import FaqList from '@/components/sections/FaqList';
import Section from '@/components/sections/Section';
import { BoardEmpty, BoardSearch, CategoryTabs, firstParam, Pagination } from '@/components/board/BoardControls';
import { BOARD_UI, FAQ_UI } from '@/content/board/ui';
import { getFaqs } from '@/lib/content/board';
import type { Faq } from '@/lib/content/types';
import { pageMetadata } from '@/lib/nav';

const PATH = '/customer/qna';
const PAGE_SIZE = 20;

const base = pageMetadata(PATH);
export const metadata: Metadata = { ...base, description: FAQ_UI.description, openGraph: { ...base.openGraph, description: FAQ_UI.description } };

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

/** 분류 목록 — 데이터에 나오는 순서대로 */
const categoriesOf = (faqs: readonly Faq[]) => [...new Set(faqs.map((f) => f.category))];

/** /customer/qna — 자주묻는질문 (?category=&q=&page=) */
export default async function Page({ searchParams }: { searchParams: SearchParams }) {
  const faqs = await getFaqs();
  // 구조화 데이터는 검색어·페이지와 관계없이 확정된 답변 전체로 한 번만 (TODO 답변 제외)
  const confirmed = faqs.filter((f) => f.confirmed);

  return (
    <main>
      <SubHero path={PATH} />
      <Section tone="hanji" label={FAQ_UI.label} title={FAQ_UI.title} description={FAQ_UI.description}>
        <Suspense fallback={<FaqSkeleton />}>
          <FaqBoard searchParams={searchParams} />
        </Suspense>
      </Section>
      <FaqJsonLd items={confirmed} />
      <PageCta />
    </main>
  );
}

async function FaqBoard({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const faqs = await getFaqs();
  const categories = categoriesOf(faqs);
  const q = firstParam(sp.q).trim();
  const category = categories.includes(firstParam(sp.category)) ? firstParam(sp.category) : '';

  const needle = q.toLowerCase();
  const matches = faqs.filter(
    (f) => (!category || f.category === category) && (!needle || f.q.toLowerCase().includes(needle) || f.a.toLowerCase().includes(needle)),
  );
  const totalPages = Math.max(1, Math.ceil(matches.length / PAGE_SIZE));
  const page = Math.min(Math.max(1, Number.parseInt(firstParam(sp.page), 10) || 1), totalPages);
  const pageItems = matches.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const options = [{ value: '', label: BOARD_UI.all }, ...categories.map((c) => ({ value: c, label: c }))];

  return (
    <>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <CategoryTabs path={PATH} label={FAQ_UI.categoryLabel} options={options} current={category} keep={{ q }} />
        <BoardSearch path={PATH} q={q} hidden={{ category }} label={FAQ_UI.searchLabel} placeholder={FAQ_UI.searchPlaceholder} />
      </div>

      <p className="mt-8 text-[13.5px] text-ink-700/70" aria-live="polite">
        {BOARD_UI.total(matches.length)}
      </p>

      <div className="mt-4">
        {pageItems.length === 0 ? (
          <BoardEmpty title={FAQ_UI.notFoundTitle} desc={FAQ_UI.notFoundDesc} />
        ) : (
          // 조건이 바뀌면 열린 항목을 닫도록 key 로 새로 그린다
          <FaqList
            key={`${category}|${q}|${page}`}
            items={pageItems.map((f) => ({ q: f.q, a: f.a, link: f.link, tag: category ? undefined : f.category }))}
          />
        )}
      </div>

      <Pagination path={PATH} page={page} totalPages={totalPages} params={{ q, category }} />
    </>
  );
}

function FaqSkeleton() {
  return (
    <div aria-busy="true" aria-label={BOARD_UI.loading}>
      <div className="h-10 w-full max-w-xl animate-pulse rounded-full bg-ink/5" />
      <div className="mt-12 divide-y divide-ink/10 rounded-3xl border border-ink/10 bg-white">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="px-8 py-6">
            <div className="h-4 w-3/4 animate-pulse rounded bg-ink/5" />
          </div>
        ))}
      </div>
    </div>
  );
}
