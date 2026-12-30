'use client';

import { useEffect, useState } from 'react';
import { MapPin, Star } from 'lucide-react';
import { BOARD_UI, COMPLIMENT_UI } from '@/content/board/ui';
import type { Compliment } from '@/lib/content/types';

const STEP = 6;
/** 이 글자 수를 넘는 후기는 접어 두고 '후기 펼치기'로 연다 */
const LONG = 220;

/** 후기 카드 목록 — 서비스별 필터 + 더보기 (데이터는 서버에서 캐시된 목록을 받는다) */
export default function ComplimentBoard({ items }: { items: readonly Compliment[] }) {
  const services = [...new Set(items.map((c) => c.service))];
  const [service, setService] = useState('');
  const [limit, setLimit] = useState(STEP);
  const [open, setOpen] = useState<ReadonlySet<string>>(new Set());
  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  // 주소의 #후기id (홈 첫 화면 후기 카드에서 이동) — 해당 후기를 펼치고 강조한 뒤 카드 위쪽이 보이게 스크롤
  const [focused, setFocused] = useState('');
  useEffect(() => {
    let done = '';
    const apply = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id || id === done || !items.some((c) => c.id === id)) return;
      done = id;
      setFocused(id);
      setOpen((prev) => new Set(prev).add(id));
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: 'start' }));
    };
    apply();
    // 다른 페이지에서 이동해 오면 주소의 # 가 첫 렌더 뒤에 붙는 경우가 있어 한 번 더 확인
    const retry = window.setTimeout(apply, 200);
    window.addEventListener('hashchange', apply);
    return () => {
      window.clearTimeout(retry);
      window.removeEventListener('hashchange', apply);
    };
  }, [items]);

  const filtered = service ? items.filter((c) => c.service === service) : items;
  const shown = filtered.slice(0, limit);

  const select = (value: string) => {
    setService(value);
    setLimit(STEP);
  };

  return (
    <>
      <div role="group" aria-label={COMPLIMENT_UI.filterLabel} className="no-scrollbar relative -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
        {[{ value: '', label: BOARD_UI.all }, ...services.map((s) => ({ value: s, label: s }))].map((o) => (
          <button
            key={o.value || 'all'}
            type="button"
            aria-pressed={service === o.value}
            onClick={() => select(o.value)}
            className="chip shrink-0 rounded-full border border-ink/15 bg-white px-4 py-2 text-[13.5px] font-semibold text-ink-700 transition hover:border-ink"
          >
            {o.label}
          </button>
        ))}
      </div>

      <p className="mt-8 text-[13.5px] text-ink-700/80" aria-live="polite">
        {COMPLIMENT_UI.shown(shown.length, filtered.length)}
      </p>

      {shown.length === 0 ? (
        <p className="mt-4 rounded-3xl border border-dashed border-ink/15 bg-white px-6 py-16 text-center text-[14px] text-ink-700/80">{COMPLIMENT_UI.empty}</p>
      ) : (
        <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((c) => (
            <li key={c.id}>
              <article id={c.id} className={`flex h-full flex-col rounded-3xl border bg-white p-7 ${focused === c.id ? 'border-bronze shadow-glow' : 'border-ink/10'}`}>
                <div className="flex items-center justify-between gap-3">
                  <span className="flex gap-0.5" role="img" aria-label={COMPLIMENT_UI.rating(c.rating)}>
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star key={i} className={`h-4 w-4 ${i < c.rating ? 'fill-bronze text-bronze' : 'text-ink/15'}`} aria-hidden="true" />
                    ))}
                  </span>
                  <span className="rounded-full bg-hanji-deep px-2.5 py-1 text-[12px] font-semibold text-ink-700">{c.service}</span>
                </div>
                <h3 className="mt-5 font-serif text-lg font-bold leading-snug">{c.title}</h3>
                <div className="mt-3 flex-1">
                  <p
                    id={`review-${c.id}`}
                    className={`whitespace-pre-line text-[14px] leading-relaxed text-ink-700/85 ${c.body.length > LONG && !open.has(c.id) ? 'line-clamp-6' : ''}`}
                  >
                    {c.body}
                  </p>
                  {c.body.length > LONG && (
                    <button
                      type="button"
                      onClick={() => toggle(c.id)}
                      aria-expanded={open.has(c.id)}
                      aria-controls={`review-${c.id}`}
                      className="mt-2 border-b border-ink/30 text-[13px] font-semibold transition hover:border-bronze hover:text-bronze"
                    >
                      {open.has(c.id) ? COMPLIMENT_UI.collapse : COMPLIMENT_UI.expand}
                    </button>
                  )}
                </div>
                <footer className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-ink/10 pt-4 text-[12.5px] text-ink-700/80">
                  <span className="font-semibold text-ink-700">{c.author}</span>
                  {c.region && (
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {c.region}
                    </span>
                  )}
                  <time dateTime={c.date}>{c.date.replaceAll('-', '.')}</time>
                  {c.sample && (
                    <span className="ml-auto rounded-full border border-ink/15 px-2 py-0.5 text-[11px] font-semibold">{BOARD_UI.sampleBadge}</span>
                  )}
                </footer>
              </article>
            </li>
          ))}
        </ul>
      )}

      {shown.length < filtered.length && (
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => setLimit((n) => n + STEP)}
            className="rounded-full border border-ink/15 bg-white px-7 py-3.5 text-[14px] font-semibold transition hover:border-ink"
          >
            {COMPLIMENT_UI.more}
          </button>
        </div>
      )}
    </>
  );
}
