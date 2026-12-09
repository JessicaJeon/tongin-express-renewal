import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ArrowUpRight, Building, MapPin, Phone } from 'lucide-react';
import PageCta from '@/components/layout/PageCta';
import SubHero from '@/components/layout/SubHero';
import Section from '@/components/sections/Section';
import { CategoryTabs, firstParam } from '@/components/board/BoardControls';
import Button from '@/components/ui/Button';
import { BOARD_UI, FRANCHISEE_UI } from '@/content/board/ui';
import { SIDO } from '@/content/regions';
import { getFranchisees } from '@/lib/content/board';
import { FAMILY_SITES } from '@/lib/company';
import { pageMetadata } from '@/lib/nav';
import PhoneLink from '@/components/ui/PhoneLink';

const PATH = '/customer/franchisee';
const partnersUrl = FAMILY_SITES.find((s) => s.name === '통인익스프레스 가맹')?.url ?? '/';

export const metadata: Metadata = pageMetadata(PATH);

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const SIDO_OPTIONS = [{ value: '', label: BOARD_UI.all }, ...SIDO.map((s) => ({ value: s, label: s }))];

/** /customer/franchisee — 가맹점(지점) 소개 (?sido=) */
export default function Page({ searchParams }: { searchParams: SearchParams }) {
  return (
    <main>
      <SubHero path={PATH} />
      <Section tone="hanji" label={FRANCHISEE_UI.label} title={FRANCHISEE_UI.title} description={FRANCHISEE_UI.description}>
        <Suspense fallback={<div className="h-64 animate-pulse rounded-3xl bg-ink/5" aria-busy="true" aria-label={BOARD_UI.loading} />}>
          <BranchList searchParams={searchParams} />
        </Suspense>
        <p className="mt-8 text-[12.5px] text-ink-700/80">{FRANCHISEE_UI.sampleNotice}</p>
      </Section>

      {/* 가맹 문의 → 통인익스프레스 가맹 사이트 */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
          <div className="flex flex-col items-start justify-between gap-6 rounded-[28px] border border-ink/10 bg-hanji p-8 sm:p-10 lg:flex-row lg:items-center">
            <div>
              <h2 className="font-serif text-2xl font-bold leading-snug">{FRANCHISEE_UI.partnerTitle}</h2>
              <p className="mt-2 text-[14.5px] text-ink-700/80">{FRANCHISEE_UI.partnerDesc}</p>
            </div>
            <Button href={partnersUrl} external variant="dark" className="shrink-0 px-7 py-4 text-[15px]">
              {FRANCHISEE_UI.partnerButton} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">(새 창)</span>
            </Button>
          </div>
        </div>
      </section>
      <PageCta />
    </main>
  );
}

async function BranchList({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const sido = (SIDO as readonly string[]).includes(firstParam(sp.sido)) ? firstParam(sp.sido) : '';
  const branches = (await getFranchisees()).filter((b) => !sido || b.sido === sido);

  return (
    <>
      <CategoryTabs path={PATH} label={FRANCHISEE_UI.filterLabel} options={SIDO_OPTIONS} current={sido} param="sido" />
      <p className="mt-8 text-[13.5px] text-ink-700/80" aria-live="polite">
        {FRANCHISEE_UI.count(branches.length)}
      </p>
      {branches.length === 0 ? (
        <p className="mt-4 rounded-3xl border border-dashed border-ink/15 bg-white px-6 py-16 text-center text-[14px] text-ink-700/80">{FRANCHISEE_UI.empty}</p>
      ) : (
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {branches.map((b) => (
            <li key={b.id} className="flex items-center justify-between gap-4 rounded-3xl border border-ink/10 bg-white p-6">
              <div className="flex min-w-0 items-center gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-bronze-pale text-bronze">
                  <Building className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 className="truncate font-semibold">{b.name}</h3>
                  <p className="mt-0.5 flex items-center gap-1 text-[13px] text-ink-700/80">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {b.sido}
                  </p>
                </div>
              </div>
              <PhoneLink
                phone={b.tel}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-ink px-4 py-2.5 text-[13px] font-semibold text-white transition hover:bg-ink-800"
                aria-label={`${b.name} ${FRANCHISEE_UI.call} ${b.tel}`}
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                {FRANCHISEE_UI.call}
              </PhoneLink>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
