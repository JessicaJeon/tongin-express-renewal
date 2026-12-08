'use client';

import Link from 'next/link';
import { Suspense, useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { ArrowUp, ArrowUpRight, MessageCircle, Phone } from 'lucide-react';
import { COMPANY } from '@/lib/company';
import { CTA } from '@/lib/nav';

const TOP_THRESHOLD = 400;

/**
 * 홈의 #apply(신청 폼)가 화면에 보이는지 감시.
 * 페이지 이동마다 다시 찾아야 하므로 usePathname 을 쓰고, 이 작은 컴포넌트만 Suspense 로 감싼다.
 */
function ApplyWatcher({ onChange }: { onChange: (visible: boolean) => void }) {
  const pathname = usePathname();
  useEffect(() => {
    onChange(false);
    const target = document.getElementById('apply');
    if (!target) return;
    const io = new IntersectionObserver(([entry]) => onChange(entry.isIntersecting), { threshold: 0.15 });
    io.observe(target);
    return () => io.disconnect();
  }, [pathname, onChange]);
  return null;
}

/**
 * 공통 플로팅 버튼 (모든 페이지 — app/layout.tsx)
 * - md 이상: 우하단 세로 버튼 — 맨 위로(400px 이후) · 전화 · 카카오톡 · 무료견적
 * - md 미만: 하단 고정 바 — 전화 걸기 · 카톡 상담 · 무료견적 (body 하단 여백은 layout 에서)
 * - #apply 폼이 보이면 무료견적 버튼 숨김
 * - 6단계 AI 챗봇 자리: 데스크톱은 이 세로 스택의 맨 아래 슬롯, 모바일은 하단 바 바로 위 우측
 *   (bottom: calc(4rem + safe-area + 12px)) — 두 경우 모두 기존 버튼과 겹치지 않는다
 */
export default function FloatingCta() {
  const [showTop, setShowTop] = useState(false);
  const [applyVisible, setApplyVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > TOP_THRESHOLD);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };

  const showQuote = !applyVisible;
  const round =
    'grid h-12 w-12 place-items-center rounded-full shadow-soft transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze';

  return (
    <>
      <Suspense fallback={null}>
        <ApplyWatcher onChange={setApplyVisible} />
      </Suspense>

      {/* ===== 데스크톱 (md 이상): 우하단 세로 버튼 ===== */}
      <div className="fixed bottom-6 right-6 z-40 hidden flex-col items-end gap-2.5 md:flex print:hidden" role="group" aria-label="빠른 상담">
        <button
          type="button"
          onClick={scrollTop}
          inert={!showTop}
          aria-label="맨 위로"
          title="맨 위로"
          className={`${round} border border-ink/10 bg-white text-ink hover:border-ink${showTop ? '' : ' pointer-events-none translate-y-2 opacity-0'}`}
        >
          <ArrowUp className="h-5 w-5" aria-hidden="true" />
        </button>
        <a
          href={COMPANY.phoneHref}
          aria-label={`전화 상담 ${COMPANY.phone}`}
          title={`전화 상담 ${COMPANY.phone}`}
          className={`${round} bg-ink text-white hover:bg-ink-800`}
        >
          <Phone className="h-5 w-5" aria-hidden="true" />
        </a>
        <a
          href={COMPANY.kakao}
          target="_blank"
          rel="noopener"
          aria-label="카카오톡 상담 (새 창)"
          title="카카오톡 상담"
          className={`${round} bg-[#FEE500] text-[#191919] hover:brightness-95`}
        >
          <MessageCircle className="h-5 w-5 fill-current" aria-hidden="true" />
        </a>
        {/* 숨겨져도 자리는 유지 — 위 버튼들이 튀지 않게 */}
        <Link
          href={CTA.quote.href}
          inert={!showQuote}
          className={`inline-flex h-12 items-center gap-1.5 rounded-full bg-bronze px-5 text-sm font-semibold text-white shadow-glow transition duration-300 hover:bg-bronze-dark${showQuote ? '' : ' pointer-events-none translate-y-2 opacity-0'}`}
        >
          {CTA.quote.shortLabel} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        {/* TODO(6단계): AI 챗봇 버튼은 이 아래 슬롯에 추가 */}
      </div>

      {/* ===== 모바일 (md 미만): 하단 고정 바 ===== */}
      <nav
        className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden print:hidden"
        aria-label="빠른 상담"
      >
        <div className={`grid h-16 ${showQuote ? 'grid-cols-3' : 'grid-cols-2'}`}>
          <a href={COMPANY.phoneHref} className="flex flex-col items-center justify-center gap-1 text-[12px] font-semibold text-ink">
            <Phone className="h-5 w-5 text-bronze" aria-hidden="true" />
            전화 걸기
          </a>
          <a
            href={COMPANY.kakao}
            target="_blank"
            rel="noopener"
            className="flex flex-col items-center justify-center gap-1 border-l border-ink/10 text-[12px] font-semibold text-ink"
          >
            <span className="grid h-5 w-5 place-items-center rounded-full bg-[#FEE500]">
              <MessageCircle className="h-3.5 w-3.5 fill-[#191919] text-[#191919]" aria-hidden="true" />
            </span>
            카톡 상담
          </a>
          {showQuote && (
            <Link
              href={CTA.quote.href}
              className="flex flex-col items-center justify-center gap-1 bg-bronze text-[12px] font-semibold text-white"
            >
              <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
              {CTA.quote.shortLabel}
            </Link>
          )}
        </div>
      </nav>
    </>
  );
}
