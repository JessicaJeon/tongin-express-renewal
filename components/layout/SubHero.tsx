import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { getPage } from '@/lib/nav';

/**
 * 서브페이지 상단 — 페이지 제목 · 브레드크럼 · 짧은 설명 (hero-bg 다크 배경)
 * 제목·설명은 lib/nav.ts 에서 가져온다. 헤더(76px, fixed) 높이만큼 위 여백.
 */
export default function SubHero({ path }: { path: string }) {
  const page = getPage(path);
  const last = page.breadcrumb.length - 1;

  return (
    <section className="hero-bg relative overflow-hidden pt-[76px] text-white">
      <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 pb-14 pt-12 lg:px-8 lg:pb-20 lg:pt-16">
        <nav aria-label="현재 위치">
          <ol className="flex flex-wrap items-center gap-1.5 text-[12.5px] text-white/50">
            {page.breadcrumb.map((crumb, i) => (
              <li key={`${crumb.label}-${i}`} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="h-3.5 w-3.5 text-white/30" aria-hidden="true" />}
                {crumb.href ? (
                  <Link href={crumb.href} className="transition hover:text-white">
                    {crumb.label}
                  </Link>
                ) : (
                  <span aria-current={i === last ? 'page' : undefined} className={i === last ? 'text-white/80' : undefined}>
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        {page.group && <p className="mt-8 text-xs font-semibold tracking-[0.25em] text-bronze-light">{page.group}</p>}
        <h1 className={`font-serif text-3xl font-bold leading-snug sm:text-4xl sm:leading-tight lg:text-5xl${page.group ? ' mt-3' : ' mt-8'}`}>
          {page.label}
        </h1>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-white/70 sm:text-base">{page.description}</p>
      </div>
    </section>
  );
}
