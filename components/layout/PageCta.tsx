import { ArrowUpRight, MessageCircle, Phone } from 'lucide-react';
import Button from '@/components/ui/Button';
import { COMPANY } from '@/lib/company';
import { CTA } from '@/lib/nav';
import { PAGE_CTA } from '@/content/subpage';
import PhoneLink from '@/components/ui/PhoneLink';

/** 서브페이지 하단 상담 CTA — 무료견적 · 전화 · 카카오톡 */
export default function PageCta() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="hero-bg relative overflow-hidden rounded-[28px] px-6 py-12 text-white sm:px-12 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:py-14">
          <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative">
            <p className="text-xs font-semibold tracking-[0.25em] text-bronze-light">{PAGE_CTA.label}</p>
            <h2 className="mt-3 whitespace-pre-line font-serif text-2xl font-bold leading-snug sm:text-3xl sm:leading-snug">
              {PAGE_CTA.title}
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/65">{PAGE_CTA.description}</p>
          </div>
          <div className="relative mt-8 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0 lg:flex-col xl:flex-row">
            <Button href={CTA.quote.href} className="px-7 py-4 text-[15px]">
              {CTA.quote.label} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <PhoneLink className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-4 text-[15px] font-semibold text-white transition hover:bg-white/10">
              <Phone className="h-4 w-4 text-bronze-light" aria-hidden="true" />
              {PAGE_CTA.phoneLabel} <span className="font-serif">{COMPANY.phone}</span>
            </PhoneLink>
            <a
              href={COMPANY.kakao}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FEE500] px-7 py-4 text-[15px] font-semibold text-[#191919] transition hover:brightness-95"
            >
              <MessageCircle className="h-4 w-4 fill-current" aria-hidden="true" /> {PAGE_CTA.kakaoLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
