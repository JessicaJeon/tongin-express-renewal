'use client';

import { useId, useState } from 'react';
import { Plus } from 'lucide-react';
import type { FaqItem } from './FaqAccordion';

/** FAQ 아코디언 (한 번에 하나만 열림) */
export default function FaqList({ items, dark }: { items: readonly FaqItem[]; dark?: boolean }) {
  const [open, setOpen] = useState<number | null>(null);
  const base = useId();

  return (
    <ul className={`divide-y rounded-3xl border ${dark ? 'divide-white/10 border-white/10' : 'divide-ink/10 border-ink/10 bg-white'}`}>
      {items.map((item, i) => {
        const expanded = open === i;
        const btnId = `${base}-q${i}`;
        const panelId = `${base}-a${i}`;
        return (
          <li key={item.q}>
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-[15px] font-semibold sm:px-8"
              >
                <span className="flex gap-3">
                  <span className={`font-serif ${dark ? 'text-bronze-light' : 'text-bronze'}`} aria-hidden="true">
                    Q.
                  </span>
                  {item.q}
                </span>
                <Plus className={`h-5 w-5 shrink-0 transition-transform ${expanded ? 'rotate-45' : ''}`} aria-hidden="true" />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              hidden={!expanded}
              className={`px-6 pb-6 text-[14.5px] leading-relaxed sm:px-8 sm:pl-[3.4rem] ${dark ? 'text-white/70' : 'text-ink-700'}`}
            >
              {item.a}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
