'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { Check, Copy, X } from 'lucide-react';
import { COMPANY } from '@/lib/company';
import { PHONE_UI } from '@/content/contact';

type Props = {
  children: ReactNode;
  className?: string;
  /** 표시용 번호 (기본: 대표번호). href 는 숫자만 남겨 tel: 로 만든다 */
  phone?: string;
  /** 팝오버 제목 (기본: 대표번호 / 그 밖의 번호는 '전화번호') */
  label?: string;
  'aria-label'?: string;
  title?: string;
};

const POP_W = 288;
const GAP = 10;

/**
 * 전화 링크 — 사이트의 모든 전화 버튼이 이 컴포넌트를 쓴다.
 * - 터치 기기((pointer: coarse)): 기본 동작 그대로 tel: 로 바로 전화
 * - PC: 기본 동작을 막고 작은 팝오버(번호 · 상담 시간 · [번호 복사])를 띄운다
 * - 자바스크립트가 없을 때도 <a href="tel:"> 이라 링크는 그대로 동작한다
 */
export default function PhoneLink({ children, className, phone = COMPANY.phone, label, ...aria }: Props) {
  const href = `tel:${phone.replace(/\D/g, '')}`;
  // 상담 시간은 대표번호에만 해당 — 지점·가맹 문의 번호에는 표시하지 않는다
  const isMain = phone === COMPANY.phone;
  const heading = label ?? (isMain ? PHONE_UI.title : PHONE_UI.otherTitle);
  const triggerRef = useRef<HTMLAnchorElement>(null);
  const popRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null);
  const [copied, setCopied] = useState<'idle' | 'ok' | 'fail'>('idle');

  const close = useCallback((returnFocus = true) => {
    setOpen(false);
    setCopied('idle');
    if (returnFocus) triggerRef.current?.focus({ preventScroll: true });
  }, []);

  const place = useCallback(() => {
    const t = triggerRef.current;
    const pop = popRef.current;
    if (!t) return;
    const r = t.getBoundingClientRect();
    const h = pop?.offsetHeight ?? 170;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    // 아래에 자리가 없으면 위로
    const below = r.bottom + GAP + h <= vh - 8 || r.top - GAP - h < 8;
    const top = below ? r.bottom + GAP : r.top - GAP - h;
    const left = Math.min(Math.max(8, r.left + r.width / 2 - POP_W / 2), vw - POP_W - 8);
    setPos({ top, left });
  }, []);

  useLayoutEffect(() => {
    if (open) place();
  }, [open, place]);

  useEffect(() => {
    if (!open) return;
    copyRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    const onDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (!popRef.current?.contains(target) && !triggerRef.current?.contains(target)) close(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('resize', place);
    window.addEventListener('scroll', place, true);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('resize', place);
      window.removeEventListener('scroll', place, true);
    };
  }, [open, close, place]);

  const onClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (window.matchMedia('(pointer: coarse)').matches) return; // 휴대폰·태블릿: 바로 전화
    e.preventDefault();
    if (open) close();
    else setOpen(true);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(phone);
      setCopied('ok');
    } catch {
      setCopied('fail');
    }
  };

  return (
    <>
      <a ref={triggerRef} href={href} onClick={onClick} className={className} aria-expanded={open || undefined} {...aria}>
        {children}
      </a>
      {open &&
        createPortal(
          <div
            ref={popRef}
            role="dialog"
            aria-label={PHONE_UI.popoverLabel}
            onBlur={(e) => {
              // Tab 으로 팝오버 밖으로 나가면 닫는다
              const next = e.relatedTarget as Node | null;
              if (next && !e.currentTarget.contains(next) && next !== triggerRef.current) close(false);
            }}
            className="fixed z-[90] rounded-2xl border border-ink/10 bg-white p-5 text-left text-ink shadow-soft"
            style={{ width: POP_W, top: pos?.top ?? -9999, left: pos?.left ?? -9999 }}
          >
            <div className="flex items-start justify-between gap-3">
              <p className="text-[12px] font-semibold tracking-[0.15em] text-bronze-dark">{heading}</p>
              <button
                type="button"
                onClick={() => close()}
                aria-label={PHONE_UI.close}
                className="-mr-1.5 -mt-1.5 grid h-8 w-8 place-items-center rounded-full text-ink-700 hover:bg-ink/5"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-1 font-serif text-[28px] font-bold leading-tight">{phone}</p>
            {isMain && (
              <>
                <p className="mt-2 text-[13px] text-ink-700">
                  <span className="font-semibold">{PHONE_UI.hoursLabel}</span> · {COMPANY.agentHours}
                </p>
                <p className="mt-0.5 text-[12.5px] text-ink-700">{COMPANY.afterHours}</p>
              </>
            )}
            <button
              ref={copyRef}
              type="button"
              onClick={copy}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-ink-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
            >
              {copied === 'ok' ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
              {copied === 'ok' ? PHONE_UI.copied : PHONE_UI.copy}
            </button>
            <p className="sr-only" aria-live="polite">
              {copied === 'ok' ? PHONE_UI.copied : copied === 'fail' ? PHONE_UI.copyFailed : ''}
            </p>
            {copied === 'fail' && <p className="mt-2 text-[12.5px] text-[#DC2626]">{PHONE_UI.copyFailed}</p>}
          </div>,
          document.body,
        )}
    </>
  );
}
