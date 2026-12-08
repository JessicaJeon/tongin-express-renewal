import { ChevronDown } from 'lucide-react';
import LegalToc from '@/components/legal/LegalToc';
import PrintButton from '@/components/legal/PrintButton';
import PageCta from '@/components/layout/PageCta';
import SubHero from '@/components/layout/SubHero';
import { LEGAL_UI } from '@/content/subpage';
import { getLegalDoc } from '@/lib/legal';
import { pageMetadata } from '@/lib/nav';

const PATH = '/regulation';

export const metadata = pageMetadata(PATH);

/** /regulation — 피해보상규정. 본문: content/legal/regulation.md (원본 _docs/regulation.docx) */
export default function Page() {
  const doc = getLegalDoc('regulation');

  return (
    <main>
      <div className="print:hidden">
        <SubHero path={PATH} />
      </div>

      <section className="hanji-texture py-14 lg:py-20 print:bg-none print:py-0">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-10 lg:px-8 print:block print:px-0">
          {/* 목차 — 모바일: 접이식 / 데스크톱: 고정 사이드바 */}
          <details className="group rounded-2xl border border-ink/10 bg-white lg:hidden print:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 text-sm font-semibold [&::-webkit-details-marker]:hidden">
              {LEGAL_UI.tocTitle}
              <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <nav aria-label={`${doc.title} ${LEGAL_UI.tocTitle}`} className="max-h-[60vh] overflow-y-auto border-t border-ink/10 px-3 py-4">
              <LegalToc toc={doc.toc} />
            </nav>
          </details>
          <aside className="hidden lg:block print:hidden">
            <nav
              aria-label={`${doc.title} ${LEGAL_UI.tocTitle}`}
              className="sticky top-[100px] max-h-[calc(100vh-120px)] overflow-y-auto rounded-2xl border border-ink/10 bg-white p-4"
            >
              <p className="px-2 pb-3 text-xs font-semibold tracking-[0.25em] text-bronze">{LEGAL_UI.tocTitle}</p>
              <LegalToc toc={doc.toc} />
            </nav>
          </aside>

          <article className="min-w-0 rounded-3xl border border-ink/10 bg-white px-5 py-8 sm:px-10 sm:py-12 print:border-0 print:p-0">
            {/* 게시 기준일 · 이전 버전 · 인쇄 */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 pb-5 text-[13px] text-ink-700">
              <p>
                {LEGAL_UI.postedDateLabel}{' '}
                <time dateTime={doc.postedDate} className="font-semibold text-ink">
                  {doc.postedDate}
                </time>
              </p>
              <div className="flex items-center gap-2">
                <details className="relative print:hidden">
                  <summary className="cursor-pointer list-none rounded-full border border-ink/15 px-4 py-2 font-semibold transition hover:border-ink [&::-webkit-details-marker]:hidden">
                    {LEGAL_UI.previousLabel}
                  </summary>
                  <div className="absolute right-0 z-10 mt-2 w-60 rounded-xl border border-ink/10 bg-white p-3 shadow-soft">
                    {doc.previousVersions.length === 0 ? (
                      <p className="text-ink-700">{LEGAL_UI.previousEmpty}</p>
                    ) : (
                      <ul className="space-y-1">
                        {doc.previousVersions.map((v) => (
                          <li key={v.href}>
                            <a href={v.href} className="block rounded-md px-2 py-1 hover:bg-hanji">
                              {v.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </details>
                <PrintButton label={LEGAL_UI.printLabel} />
              </div>
            </div>

            {/* 본문 — 저장소 안의 md 를 서버에서 변환한 HTML (외부 입력 아님) */}
            <div className="legal" dangerouslySetInnerHTML={{ __html: doc.html }} />
          </article>
        </div>
      </section>

      <div className="print:hidden">
        <PageCta />
      </div>
    </main>
  );
}
