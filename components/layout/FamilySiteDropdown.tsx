'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronUp } from 'lucide-react';
import { FAMILY_SITES } from '@/lib/company';

/** 푸터 FAMILY SITE 드롭다운 — 바깥 클릭 · ESC로 닫힘 */
export default function FamilySiteDropdown() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('click', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-6 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-[13px] text-white lg:w-56"
        aria-expanded={open}
        aria-controls="family-list"
      >
        FAMILY SITE{' '}
        <ChevronUp
          className="h-4 w-4 transition-transform"
          style={open ? { transform: 'rotate(180deg)' } : undefined}
          aria-hidden="true"
        />
      </button>
      <ul
        id="family-list"
        className={`absolute bottom-full right-0 mb-2 w-full overflow-hidden rounded-lg border border-white/10 bg-ink-800 py-1 text-[13px] shadow-2xl lg:w-56${open ? '' : ' hidden'}`}
      >
        {FAMILY_SITES.map((site) => (
          <li key={site.url}>
            <a
              href={site.url}
              target="_blank"
              rel="noopener"
              className="block px-4 py-2 hover:bg-white/5 hover:text-white"
              onClick={() => setOpen(false)}
            >
              {site.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
