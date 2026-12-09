import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import Button from '@/components/ui/Button';
import { NOT_FOUND } from '@/content/subpage';
import { COMPANY } from '@/lib/company';
import { CTA, getPage } from '@/lib/nav';
import PhoneLink from '@/components/ui/PhoneLink';

// 404 응답에는 Next.js 가 noindex 를 자동으로 붙인다
export const metadata: Metadata = { title: '페이지를 찾을 수 없습니다' };

/** 404 — 없는 주소. 헤더가 다크 배경 위에서 시작하므로 hero-bg 로 연다 */
export default function NotFound() {
  return (
    <main>
      <section className="hero-bg relative overflow-hidden pt-[76px] text-white">
        <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-14 lg:px-8 lg:pb-24 lg:pt-20">
          <p className="text-xs font-semibold tracking-[0.25em] text-bronze-light">{NOT_FOUND.label}</p>
          <h1 className="mt-5 whitespace-pre-line font-serif text-3xl font-bold leading-snug sm:text-4xl">{NOT_FOUND.title}</h1>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-white/70">{NOT_FOUND.description}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button href="/" variant="outlineDark" className="px-7 py-4 text-[15px]">
              {NOT_FOUND.homeLabel}
            </Button>
            <Button href={CTA.quote.href} className="px-7 py-4 text-[15px]">
              {CTA.quote.label} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>

      <section className="hanji-texture">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
          <h2 className="font-serif text-xl font-bold">{NOT_FOUND.linksTitle}</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {NOT_FOUND.links.map((path) => {
              const page = getPage(path);
              return (
                <li key={path}>
                  <Link
                    href={path}
                    className="flex h-full items-center justify-between gap-4 rounded-3xl border border-ink/10 bg-white px-6 py-5 transition hover:border-bronze/40 hover:shadow-soft"
                  >
                    <span>
                      <span className="block font-semibold">{page.label}</span>
                      <span className="mt-1 block text-[13px] leading-relaxed text-ink-700/80">{page.description}</span>
                    </span>
                    <ChevronRight className="h-4 w-4 shrink-0 text-bronze" aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="mt-10 text-[14px] text-ink-700">
            {NOT_FOUND.phoneLabel}{' '}
            <PhoneLink className="font-serif font-bold text-ink underline-offset-4 hover:underline">
              {COMPANY.phone}
            </PhoneLink>
          </p>
        </div>
      </section>
    </main>
  );
}
