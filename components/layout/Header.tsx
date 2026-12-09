'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, Phone } from 'lucide-react';
import { useScrolled } from '@/hooks/useScrolled';
import { COMPANY } from '@/lib/company';
import { CTA, MAIN_NAV, isPathActive } from '@/lib/nav';
import DesktopNav from './DesktopNav';
import Logo from './Logo';
import MobileDrawer from './MobileDrawer';
import PhoneLink from '@/components/ui/PhoneLink';

/** 현재 경로가 속한 메뉴 그룹 (드로어를 열 때 그 그룹을 펼쳐 둠) */
function groupOf(pathname: string): string | null {
  const g = MAIN_NAV.find((item) => item.kind === 'group' && isPathActive(pathname, item));
  return g ? g.label : null;
}

/* ===== STICKY HEADER (GNB) ===== */
export default function Header() {
  // 스크롤 40px 이후 헤더 배경 전환 (원본 onScroll)
  const scrolled = useScrolled(40);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  const openDrawer = () => {
    // 클릭 시점의 경로로 현재 그룹을 펼침 (렌더 중 URL 을 읽지 않음)
    setOpenGroup(groupOf(window.location.pathname));
    setDrawerOpen(true);
  };
  const closeDrawer = () => setDrawerOpen(false);

  // 드로어: 본문 스크롤 잠금 · ESC 닫기 · 닫히면 햄버거 버튼으로 포커스 복귀
  useEffect(() => {
    if (!drawerOpen) {
      if (wasOpen.current) burgerRef.current?.focus({ preventScroll: true });
      wasOpen.current = false;
      return;
    }
    wasOpen.current = true;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', onKey);
    };
  }, [drawerOpen]);

  return (
    <>
      <header id="header" className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 print:hidden${scrolled ? ' scrolled' : ''}`}>
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-4 px-5 lg:px-8">
          <Link href="/" className="group flex shrink-0 items-center gap-3" aria-label={`${COMPANY.brandKo} 홈`}>
            <Logo variant="auto" height={40} eager />
          </Link>

          <DesktopNav />

          <div className="flex items-center gap-2">
            <PhoneLink
              className="hdr-phone hidden items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3.5 py-2 text-sm font-semibold text-white transition-colors md:inline-flex"
            >
              <Phone className="h-4 w-4 text-bronze-light" aria-hidden="true" /> {COMPANY.phone}
            </PhoneLink>
            <Link
              href={CTA.quote.href}
              className="hidden items-center gap-1.5 rounded-full bg-bronze px-4 py-2.5 text-sm font-semibold text-white shadow-glow transition hover:bg-bronze-dark sm:inline-flex"
            >
              {CTA.quote.label} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <button
              ref={burgerRef}
              type="button"
              onClick={openDrawer}
              className="hdr-burger grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white xl:hidden"
              aria-label="메뉴 열기"
              aria-controls="drawer"
              aria-expanded={drawerOpen}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileDrawer
        open={drawerOpen}
        onClose={closeDrawer}
        openGroup={openGroup}
        onToggleGroup={(label) => setOpenGroup((g) => (g === label ? null : label))}
      />
    </>
  );
}
