'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type FocusEvent, type KeyboardEvent } from 'react';
import { ChevronDown } from 'lucide-react';
import { MAIN_NAV } from '@/lib/nav';
import IsActive from './IsActive';

const CLOSE_DELAY = 150;

/**
 * 데스크톱 GNB (xl 이상)
 * - 하위 메뉴: 마우스 호버 · 키보드 포커스로 열림, 벗어나면 150ms 후 닫힘, ESC 로 닫고 버튼으로 포커스 복귀
 * - 고객참여처럼 항목이 많은 메뉴는 2열 메가메뉴
 */
export default function DesktopNav() {
  const [open, setOpen] = useState<number | null>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  /** ESC 로 버튼에 포커스를 돌려줄 때 다시 열리지 않게 */
  const suppressFocusOpen = useRef(false);

  const openNow = (i: number) => {
    window.clearTimeout(closeTimer.current);
    setOpen(i);
  };
  const closeSoon = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(null), CLOSE_DELAY);
  };
  const closeNow = () => {
    window.clearTimeout(closeTimer.current);
    setOpen(null);
  };

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  // 버튼은 IsActive(Suspense) 안에서 fallback → 실제 요소로 교체되므로 ref 대신 DOM 에서 찾는다
  const onKeyDown = (i: number) => (e: KeyboardEvent<HTMLDivElement>) => {
    const trigger = e.currentTarget.querySelector<HTMLButtonElement>('button[aria-haspopup]');
    if (e.key === 'Escape' && open === i) {
      e.preventDefault();
      closeNow();
      suppressFocusOpen.current = true;
      trigger?.focus();
      suppressFocusOpen.current = false;
    }
    // 버튼에서 ↓ : 열고 첫 항목으로
    if (e.key === 'ArrowDown' && e.target === trigger) {
      e.preventDefault();
      openNow(i);
      const panel = document.getElementById(`gnb-panel-${i}`);
      // 열림(inert 해제)이 커밋된 뒤 포커스
      window.setTimeout(() => panel?.querySelector<HTMLAnchorElement>('a')?.focus(), 0);
    }
  };

  const onBlur = (e: FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) closeSoon();
  };

  return (
    <nav className="hidden items-center gap-1 text-[14.5px] font-medium xl:flex" aria-label="주 메뉴">
      {MAIN_NAV.map((item, i) => {
        if (item.kind === 'page') {
          return (
            <IsActive key={item.path} item={item}>
              {(active) => (
                <Link
                  href={item.path}
                  aria-current={active ? 'page' : undefined}
                  className={`hdr-link relative block px-3 py-2 text-white/80 transition-colors hover:text-white${active ? ' is-active' : ''}`}
                >
                  {item.label}
                </Link>
              )}
            </IsActive>
          );
        }

        const isOpen = open === i;
        const panelId = `gnb-panel-${i}`;
        return (
          <div
            key={item.label}
            className="relative"
            onMouseEnter={() => openNow(i)}
            onMouseLeave={closeSoon}
            onFocus={() => {
              if (!suppressFocusOpen.current) openNow(i);
            }}
            onBlur={onBlur}
            onKeyDown={onKeyDown(i)}
          >
            <IsActive item={item}>
              {(active) => (
                <button
                  type="button"
                  aria-haspopup="true"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => openNow(i)}
                  className={`hdr-link relative flex items-center gap-1 px-3 py-2 text-white/80 transition-colors hover:text-white${active ? ' is-active' : ''}`}
                >
                  {item.label}
                  <ChevronDown className={`h-3.5 w-3.5 transition-transform${isOpen ? ' rotate-180' : ''}`} aria-hidden="true" />
                </button>
              )}
            </IsActive>
            <div
              id={panelId}
              // 닫히는 페이드 중에도 Tab 이 하위 메뉴로 들어가지 않게
              inert={!isOpen}
              className={`nav-dd absolute left-1/2 top-full pt-2${isOpen ? ' open' : ''}`}
            >
              <ul
                className={`rounded-xl border border-ink/5 bg-white p-2 shadow-soft ${item.mega ? 'grid w-[26rem] grid-cols-2 gap-x-1' : 'w-48'}`}
              >
                {item.children.map((child) => (
                  <li key={child.path}>
                    <IsActive item={child}>
                      {(active) => (
                        <Link
                          href={child.path}
                          onClick={closeNow}
                          aria-current={active ? 'page' : undefined}
                          className={`block rounded-lg px-3 py-2 text-sm hover:bg-hanji hover:text-bronze focus-visible:bg-hanji focus-visible:text-bronze ${active ? 'bg-hanji font-semibold text-bronze' : 'text-ink-700'}`}
                        >
                          {child.label}
                        </Link>
                      )}
                    </IsActive>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
      })}
    </nav>
  );
}
