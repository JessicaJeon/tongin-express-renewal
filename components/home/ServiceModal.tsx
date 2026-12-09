'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, BadgeCheck, ListOrdered, ShieldCheck, X } from 'lucide-react';
import { buttonClass } from '@/components/ui/Button';
import { useHomeEvent } from '@/hooks/useHomeEvent';
import { MODAL, type ServiceModalKey } from '@/lib/estimate/data';
import { emitHomeEvent } from '@/lib/events';

/* ===== SERVICE DETAIL MODAL (원본 #modal) ===== */
export default function ServiceModal() {
  const [key, setKey] = useState<ServiceModalKey>('family');
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  useHomeEvent('open-service-modal', (k) => {
    lastFocus.current = document.activeElement as HTMLElement | null;
    setKey(k);
    setOpen(true);
  });

  // 열림: 스크롤 잠금 · ESC · 닫기 버튼 포커스 / 닫힘: 이전 포커스 복원
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const t = window.setTimeout(() => closeRef.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', onKey);
      // preventScroll: 모달 CTA로 견적기로 스크롤 중일 때 카드 위치로 되돌아가지 않도록
      lastFocus.current?.focus({ preventScroll: true });
    };
  }, [open]);

  const d = MODAL[key];

  const toEstimator = () => {
    setOpen(false);
    emitHomeEvent('estimator-preset', d.svc);
    document.getElementById('estimator')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      id="modal"
      className={`fixed inset-0 z-[70] flex items-end justify-center bg-ink/60 p-0 backdrop-blur-sm sm:items-center sm:p-6${open ? '' : ' hidden-modal'}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="m-title"
      // 닫힘 상태는 inert 로 포커스·보조기기에서 제외 (aria-hidden 은 포커스가 남아 있으면 브라우저가 경고)
      inert={!open}
      onClick={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
    >
      <div className="modal-panel relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-hanji shadow-2xl sm:rounded-3xl">
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-ink/10 bg-hanji/95 p-6 backdrop-blur sm:p-8">
          <div className="flex items-center gap-4">
            <span className="seal">{d.seal}</span>
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-bronze">{d.eng}</p>
              <h3 id="m-title" className="font-serif text-2xl font-bold">
                {d.title}
              </h3>
            </div>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={() => setOpen(false)}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink/10 bg-white transition hover:border-ink"
            aria-label="닫기"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <div className="p-6 sm:p-8">
          <p className="text-[15px] leading-relaxed text-ink-700/85">{d.desc}</p>
          <h4 className="mt-8 flex items-center gap-2 text-[13px] font-bold tracking-wider text-ink">
            <ListOrdered className="h-4 w-4 text-bronze" aria-hidden="true" /> 세부 작업 절차
          </h4>
          <ol className="mt-4 space-y-3">
            {d.steps.map(([title, desc], i) => (
              <li key={title} className="flex gap-4 rounded-2xl border border-ink/10 bg-white p-4">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ink font-serif text-sm font-bold text-white">{i + 1}</span>
                <div>
                  <p className="font-semibold">{title}</p>
                  <p className="mt-0.5 text-[13px] leading-relaxed text-ink-700/80">{desc}</p>
                </div>
              </li>
            ))}
          </ol>
          <h4 className="mt-8 flex items-center gap-2 text-[13px] font-bold tracking-wider text-ink">
            <ShieldCheck className="h-4 w-4 text-bronze" aria-hidden="true" /> 통인 보장 내역
          </h4>
          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {d.guarantee.map((g) => (
              <li key={g} className="flex items-center gap-2.5 rounded-xl border border-bronze/20 bg-bronze-pale/40 px-4 py-3 text-[13.5px] font-medium">
                <BadgeCheck className="h-4 w-4 shrink-0 text-bronze" aria-hidden="true" />
                {g}
              </li>
            ))}
          </ul>
          <button type="button" onClick={toEstimator} className={buttonClass('dark', { block: true, className: 'mt-8 py-4 text-[15px]' })}>
            이 서비스로 견적 시뮬레이션 <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
