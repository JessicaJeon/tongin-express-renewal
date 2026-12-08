import { ArrowUpRight, Check } from 'lucide-react';
import PageCta from '@/components/layout/PageCta';
import SubHero from '@/components/layout/SubHero';
import Button from '@/components/ui/Button';
import { FAMILY_SITES } from '@/lib/company';
import { pageMetadata } from '@/lib/nav';
import { LAND } from '@/content/subpage';

const PATH = '/land';

export const metadata = pageMetadata(PATH);

const landSite = FAMILY_SITES.find((site) => site.name === LAND.siteName);

/** /land — 부동산서비스: 통인부동산중개네트워크(tonginland.com)로 안내. TODO(3단계): 세부 내용 보강 */
export default function Page() {
  return (
    <main>
      <SubHero path={PATH} />
      <section className="hanji-texture py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mx-auto max-w-3xl rounded-3xl border border-ink/10 bg-white px-6 py-12 sm:px-12">
            <p className="text-xs font-semibold tracking-[0.25em] text-bronze">{LAND.label}</p>
            <h2 className="mt-3 whitespace-pre-line font-serif text-2xl font-bold leading-snug sm:text-3xl sm:leading-snug">{LAND.title}</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-700">{LAND.description}</p>
            <ul className="mt-8 space-y-3">
              {LAND.points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-[15px]">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-bronze-pale text-bronze">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
            {landSite && (
              <Button href={landSite.url} external className="mt-10 px-7 py-4 text-[15px]">
                {LAND.buttonLabel} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                <span className="sr-only">(새 창)</span>
              </Button>
            )}
          </div>
        </div>
      </section>
      <PageCta />
    </main>
  );
}
