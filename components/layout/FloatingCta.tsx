'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { Suspense, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { ArrowUp, ArrowUpRight, MessageCircle, MessagesSquare, Phone } from 'lucide-react';
import { CHAT_UI } from '@/content/ai/chat';
import { COMPANY } from '@/lib/company';
import { CTA } from '@/lib/nav';
import PhoneLink from '@/components/ui/PhoneLink';

const TOP_THRESHOLD = 400;

/** AI 상담 창 — 처음 열 때만 코드를 불러온다 (모든 페이지 로딩에 영향 없음) */
const ChatPanel = dynamic(() => import('@/components/chat/ChatPanel'), { ssr: false });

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
 * - AI 상담(6-B, aiEnabled 일 때만): 데스크톱은 이 세로 스택의 맨 아래, 모바일은 하단 바 바로 위 우측
 *   (bottom: calc(4rem + safe-area + 12px)) — 두 경우 모두 기존 버튼과 겹치지 않는다
 */
export default function FloatingCta({ aiEnabled = false }: { /** GEMINI_API_KEY 가 있을 때만 AI 상담 버튼 (layout 에서 넘김) */ aiEnabled?: boolean }) {
  const [showTop, setShowTop] = useState(false);
  const [applyVisible, setApplyVisible] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatLoaded, setChatLoaded] = useState(false);
  const lastLauncher = useRef<HTMLButtonElement | null>(null);

  const openChat = (e: React.MouseEvent<HTMLButtonElement>) => {
    lastLauncher.current = e.currentTarget;
    setChatLoaded(true);
    setChatOpen(true);
  };
  const restoreFocus = useRef(false);
  const closeChat = () => {
    restoreFocus.current = true;
    setChatOpen(false);
  };
  // 닫힌 뒤(버튼이 다시 보인 뒤) 연 버튼으로 포커스를 돌려준다
  useEffect(() => {
    if (chatOpen || !restoreFocus.current) return;
    restoreFocus.current = false;
    lastLauncher.current?.focus({ preventScroll: true });
  }, [chatOpen]);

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
        <PhoneLink
          aria-label={`전화 상담 ${COMPANY.phone}`}
          title={`전화 상담 ${COMPANY.phone}`}
          className={`${round} bg-ink text-white hover:bg-ink-800`}
        >
          <Phone className="h-5 w-5" aria-hidden="true" />
        </PhoneLink>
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
        {aiEnabled && (
          <button
            type="button"
            onClick={openChat}
            aria-label={CHAT_UI.launcherLabel}
            aria-haspopup="dialog"
            aria-expanded={chatOpen}
            className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-white shadow-soft transition hover:bg-ink-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
          >
            <MessagesSquare className="h-4 w-4 text-bronze-light" aria-hidden="true" /> {CHAT_UI.launcher}
          </button>
        )}
      </div>

      {/* ===== 모바일: AI 상담 버튼 (하단 바 바로 위 우측) ===== */}
      {aiEnabled && (
        <button
          type="button"
          onClick={openChat}
          aria-label={CHAT_UI.launcherLabel}
          aria-haspopup="dialog"
          aria-expanded={chatOpen}
          className={`fixed right-4 z-40 h-13 w-13 place-items-center rounded-full bg-ink text-white shadow-soft md:hidden print:hidden ${chatOpen ? 'hidden' : 'grid'}`}
          style={{ bottom: 'calc(4rem + env(safe-area-inset-bottom) + 12px)' }}
        >
          <MessagesSquare className="h-5 w-5 text-bronze-light" aria-hidden="true" />
          <span className="sr-only">{CHAT_UI.launcher}</span>
        </button>
      )}

      {aiEnabled && chatLoaded && <ChatPanel open={chatOpen} onClose={closeChat} />}

      {/* ===== 모바일 (md 미만): 하단 고정 바 ===== */}
      <nav
        className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden print:hidden"
        aria-label="빠른 상담"
      >
        <div className={`grid h-16 ${showQuote ? 'grid-cols-3' : 'grid-cols-2'}`}>
          <PhoneLink className="flex flex-col items-center justify-center gap-1 text-[12px] font-semibold text-ink">
            <Phone className="h-5 w-5 text-bronze" aria-hidden="true" />
            전화 걸기
          </PhoneLink>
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
