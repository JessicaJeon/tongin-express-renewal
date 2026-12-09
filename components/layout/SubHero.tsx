import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { imageExists } from '@/components/ui/SiteImage';
import JsonLd from '@/components/seo/JsonLd';
import { getPage } from '@/lib/nav';
import { breadcrumbJsonLd } from '@/lib/seo/jsonld';

/**
 * 서브페이지 상단 — 페이지 제목 · 브레드크럼 · 짧은 설명 (hero-bg 다크 배경)
 * 제목·설명은 lib/nav.ts 에서 가져온다. 헤더(76px, fixed) 높이만큼 위 여백.
 * - lead: 설명 대신 보여줄 짧은 리드 문구 (content/pages/[slug].ts)
 * - image: 배경 사진 (public 에 파일이 있을 때만 깔림 — 없으면 기본 hero-bg)
 */
export default function SubHero({ path, lead, image }: { path: string; lead?: string; image?: { src: string; alt: string } }) {
  const page = getPage(path);
  const last = page.breadcrumb.length - 1;
  const bg = image && imageExists(image.src) ? image : null;

  return (
    <section className="hero-bg relative overflow-hidden pt-[76px] text-white">
      <JsonLd data={breadcrumbJsonLd(path)} />
      {bg && (
        <>
          <Image src={bg.src} alt="" fill preload fetchPriority="high" sizes="100vw" className="object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink-900 via-ink-900/80 to-ink-900/30" aria-hidden="true" />
        </>
      )}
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
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-white/70 sm:text-base">{lead ?? page.description}</p>
      </div>
    </section>
  );
}
