'use client';

import Link from 'next/link';
import { Suspense, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

export type TabItem = { label: string; href: string };

type Props = { items: readonly TabItem[]; label: string };

/** 앵커 탭: 화면에 보이는 섹션을 따라 활성 표시 (스크롤 스파이) */
function useActiveAnchor(items: readonly TabItem[]) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const ids = items.filter((t) => t.href.startsWith('#')).map((t) => t.href.slice(1));
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(`#${visible[0].target.id}`);
      },
      { rootMargin: '-140px 0px -55% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);
  return active;
}

function Tabs({ items, label, pathname }: Props & { pathname: string | null }) {
  const activeAnchor = useActiveAnchor(items);
  const listRef = useRef<HTMLUListElement>(null);
  const activeHref = activeAnchor ?? (pathname && items.some((t) => t.href === pathname) ? pathname : null);

  // 모바일: 활성 탭이 가로 스크롤 밖에 있으면 가운데로 (페이지 세로 스크롤은 건드리지 않음)
  useEffect(() => {
    const ul = listRef.current;
    const el = ul?.querySelector<HTMLElement>('[aria-current]');
    if (!ul || !el) return;
    ul.scrollTo({ left: el.offsetLeft - ul.clientWidth / 2 + el.offsetWidth / 2, behavior: 'smooth' });
  }, [activeHref]);

  return (
    <nav aria-label={label} className="sticky top-[76px] z-30 border-b border-ink/10 bg-hanji/90 backdrop-blur-md print:hidden">
      <ul ref={listRef} className="relative no-scrollbar mx-auto flex max-w-7xl gap-1 overflow-x-auto px-5 lg:px-8">
        {items.map((t) => {
          const isAnchor = t.href.startsWith('#');
          const active = isAnchor ? activeAnchor === t.href : pathname === t.href;
          return (
            <li key={t.href} className="shrink-0">
              <Link
                href={t.href}
                aria-current={active ? (isAnchor ? 'location' : 'page') : undefined}
                className={`relative block px-4 py-4 text-[14px] font-semibold transition ${
                  active ? 'text-bronze' : 'text-ink-700 hover:text-ink'
                }`}
              >
                {t.label}
                <span
                  className={`absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-bronze transition-opacity ${active ? 'opacity-100' : 'opacity-0'}`}
                  aria-hidden="true"
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function WithPathname(props: Props) {
  const pathname = usePathname();
  return <Tabs {...props} pathname={pathname} />;
}

/**
 * 페이지 안 탭 — href 가 "#id" 면 앵커 이동(스크롤 스파이), "/path" 면 페이지 전환(현재 페이지 표시).
 * usePathname 은 Suspense 안 작은 컴포넌트에서만 읽는다 (CLAUDE.md 캐시·렌더링 규칙).
 */
export default function TabNav(props: Props) {
  return (
    <Suspense fallback={<Tabs {...props} pathname={null} />}>
      <WithPathname {...props} />
    </Suspense>
  );
}
