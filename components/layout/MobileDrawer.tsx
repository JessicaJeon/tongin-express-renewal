'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { ArrowUpRight, ChevronDown, ChevronRight, MessageCircle, Phone, X } from 'lucide-react';
import { COMPANY } from '@/lib/company';
import { CTA, MAIN_NAV } from '@/lib/nav';
import IsActive from './IsActive';
import Logo from './Logo';
import PhoneLink from '@/components/ui/PhoneLink';

type Props = {
  open: boolean;
  onClose: () => void;
  /** 펼쳐진 아코디언 그룹 (한 번에 하나) */
  openGroup: string | null;
  onToggleGroup: (label: string) => void;
};

/**
 * 모바일 드로어 (xl 미만)
 * - 하위 메뉴는 아코디언(한 번에 하나), 현재 페이지 그룹은 열린 상태로 시작 (Header 가 열 때 지정)
 * - 열리면 닫기 버튼으로 포커스, 닫힘 시 포커스 복귀는 Header 가 처리
 */
export default function MobileDrawer({ open, onClose, openGroup, onToggleGroup }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const asideRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => closeRef.current?.focus(), 50);
    // 열려 있는 동안 Tab 이 드로어 밖(뒤 페이지)으로 나가지 않게 처음↔끝을 잇는다
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Tab' || !asideRef.current) return;
      const items = [...asideRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')].filter((el) => el.offsetParent !== null);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || !asideRef.current.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !asideRef.current.contains(active))) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const linkBase = 'flex items-center justify-between rounded-xl px-4 py-3.5 hover:bg-white';

  return (
    <>
      <div
        id="drawer-backdrop"
        className={`fixed inset-0 z-[60] bg-ink/50 backdrop-blur-sm print:hidden${open ? '' : ' hidden'}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        ref={asideRef}
        id="drawer"
        role="dialog"
        aria-modal={open}
        className={`fixed right-0 top-0 z-[61] flex h-full w-[86%] max-w-sm flex-col bg-hanji shadow-2xl print:hidden${open ? '' : ' closed'}`}
        aria-label="모바일 메뉴"
        inert={!open}
      >
        <div className="flex items-center justify-between border-b border-ink/10 px-6 py-5">
          {/* 드로어는 항상 밝은 한지 배경이라 컬러 로고 고정 */}
          <Logo variant="color" height={40} />
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="grid h-10 w-10 place-items-center rounded-full border border-ink/10"
            aria-label="메뉴 닫기"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 text-[15px]" aria-label="모바일 주 메뉴">
          <ul>
            {MAIN_NAV.map((item) => {
              if (item.kind === 'page') {
                return (
                  <li key={item.path}>
                    <IsActive item={item}>
                      {(active) => (
                        <Link
                          href={item.path}
                          onClick={onClose}
                          aria-current={active ? 'page' : undefined}
                          className={`${linkBase}${active ? ' bg-white font-semibold text-bronze' : ''}`}
                        >
                          {item.label}
                          <ChevronRight className="h-4 w-4 text-ink/30" aria-hidden="true" />
                        </Link>
                      )}
                    </IsActive>
                  </li>
                );
              }
              const expanded = openGroup === item.label;
              const panelId = `drawer-group-${item.path.replace(/\W/g, '')}`;
              return (
                <li key={item.label}>
                  <IsActive item={item}>
                    {(active) => (
                      <button
                        type="button"
                        onClick={() => onToggleGroup(item.label)}
                        aria-expanded={expanded}
                        aria-controls={panelId}
                        className={`${linkBase} w-full text-left${active ? ' font-semibold text-bronze' : ''}`}
                      >
                        {item.label}
                        <ChevronDown className={`h-4 w-4 text-ink/40 transition-transform${expanded ? ' rotate-180' : ''}`} aria-hidden="true" />
                      </button>
                    )}
                  </IsActive>
                  <ul id={panelId} className={`mb-1 ml-4 border-l border-ink/10 pl-2${expanded ? '' : ' hidden'}`}>
                    {item.children.map((child) => (
                      <li key={child.path}>
                        <IsActive item={child}>
                          {(active) => (
                            <Link
                              href={child.path}
                              onClick={onClose}
                              aria-current={active ? 'page' : undefined}
                              className={`block rounded-lg px-4 py-2.5 text-[14px] hover:bg-white ${active ? 'bg-white font-semibold text-bronze' : 'text-ink-700'}`}
                            >
                              {child.label}
                            </Link>
                          )}
                        </IsActive>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="space-y-2 border-t border-ink/10 p-5">
          <div className="grid grid-cols-2 gap-2">
            <PhoneLink
              className="flex items-center justify-center gap-2 rounded-full border border-ink/15 bg-white py-3 text-[14px] font-semibold"
            >
              <Phone className="h-4 w-4 text-bronze" aria-hidden="true" /> {COMPANY.phone}
            </PhoneLink>
            <a
              href={COMPANY.kakao}
              target="_blank"
              rel="noopener"
              className="flex items-center justify-center gap-2 rounded-full bg-[#FEE500] py-3 text-[14px] font-semibold text-[#191919]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" /> 카톡 상담
            </a>
          </div>
          <Link
            href={CTA.quote.href}
            onClick={onClose}
            className="flex items-center justify-center gap-2 rounded-full bg-bronze py-3 font-semibold text-white"
          >
            {CTA.quote.label} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </aside>
    </>
  );
}
