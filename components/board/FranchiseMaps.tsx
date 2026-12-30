'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import Image from 'next/image';
import { Maximize2 } from 'lucide-react';
import { FRANCHISEE_UI } from '@/content/board/ui';

const MAPS = FRANCHISEE_UI.maps;

/** 가맹점 현황 지도 탭 (서울 · 인천·경기 · 지방 · 협력업체) — 좌우 화살표·Home·End 로 이동 */
export default function FranchiseMaps() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const move = (i: number) => {
    const next = (i + MAPS.length) % MAPS.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowRight') move(active + 1);
    else if (e.key === 'ArrowLeft') move(active - 1);
    else if (e.key === 'Home') move(0);
    else if (e.key === 'End') move(MAPS.length - 1);
    else return;
    e.preventDefault();
  };

  return (
    <div>
      <div role="tablist" aria-label={FRANCHISEE_UI.tabsLabel} className="flex flex-wrap gap-2">
        {MAPS.map((m, i) => (
          <button
            key={m.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`fmap-tab-${m.id}`}
            aria-selected={i === active}
            aria-controls={`fmap-panel-${m.id}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={onKey}
            className={`rounded-full border px-5 py-2.5 text-[14px] font-semibold transition ${
              i === active ? 'border-ink bg-ink text-white' : 'border-ink/15 bg-white text-ink hover:border-ink'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {MAPS.map((m, i) => (
        <div
          key={m.id}
          role="tabpanel"
          id={`fmap-panel-${m.id}`}
          aria-labelledby={`fmap-tab-${m.id}`}
          hidden={i !== active}
          className="mt-6"
        >
          <div className="overflow-hidden rounded-[28px] border border-ink/10 bg-white">
            <Image
              src={m.src}
              alt={m.alt}
              width={FRANCHISEE_UI.mapSize.width}
              height={FRANCHISEE_UI.mapSize.height}
              sizes="(min-width: 1280px) 1216px, 100vw"
              className="h-auto w-full"
              priority={i === 0}
            />
          </div>
          <div className="mt-3 flex justify-end">
            <a
              href={m.src}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-1.5 border-b border-ink/30 pb-0.5 text-[13.5px] font-semibold hover:border-ink"
            >
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              {m.label} {FRANCHISEE_UI.zoom}
              <span className="sr-only">{FRANCHISEE_UI.newTab}</span>
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}
