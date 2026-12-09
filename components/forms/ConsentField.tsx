'use client';

import { useState } from 'react';
import Link from 'next/link';
import Modal from '@/components/ui/Modal';
import { PRIVACY_DRAFT, PRIVACY_NOTICE, PRIVACY_UI } from '@/content/forms/privacy';
import { FORM_TEXT } from '@/content/forms/text';
import type { InquiryType } from '@/lib/forms/schema';

type Props = {
  type: InquiryType;
  id: string;
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  error?: string;
};

/** 개인정보 수집·이용 동의 (필수) + 전문 보기 모달 */
export default function ConsentField({ type, id, label, checked, onChange, error }: Props) {
  const [open, setOpen] = useState(false);
  const notice = PRIVACY_NOTICE[type];
  const errId = `${id}-err`;

  return (
    <div>
      <div className="flex items-start justify-between gap-3">
        <label htmlFor={id} className="flex items-start gap-2.5 text-[13px] text-ink-700/80">
          <input
            id={id}
            type="checkbox"
            checked={checked}
            onChange={(e) => onChange(e.target.checked)}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? errId : undefined}
            className="mt-0.5 h-4 w-4 shrink-0 accent-[#9A6B32]"
          />
          <span>{label}</span>
        </label>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          className="shrink-0 border-b border-ink/30 text-[12px] font-semibold text-ink-700 transition hover:border-bronze hover:text-bronze"
        >
          {FORM_TEXT.agreeView}
        </button>
      </div>
      {error && (
        <p id={errId} className="mt-1.5 text-[12px] text-red-600">
          {error}
        </p>
      )}

      <Modal open={open} onClose={() => setOpen(false)} title={FORM_TEXT.agreeTitle} closeLabel={FORM_TEXT.close}>
        <dl className="divide-y divide-ink/10 rounded-2xl border border-ink/10 bg-hanji text-[14px]">
          {(
            [
              [PRIVACY_UI.itemsLabel, notice.items],
              [PRIVACY_UI.purposeLabel, notice.purpose],
              [PRIVACY_UI.retentionLabel, notice.retention],
            ] as const
          ).map(([k, v]) => (
            <div key={k} className="px-5 py-4">
              <dt className="text-[12px] font-semibold tracking-wide text-bronze">{k}</dt>
              <dd className="mt-1 leading-relaxed text-ink-700">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-[13px] leading-relaxed text-ink-700/80">{PRIVACY_UI.refuse}</p>
        {PRIVACY_DRAFT && <p className="mt-2 text-[12px] text-ink/65">{PRIVACY_UI.draftNote}</p>}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <Link href="/privacy" className="border-b border-ink/30 text-[13px] font-semibold transition hover:border-bronze hover:text-bronze">
            {PRIVACY_UI.policyLink}
          </Link>
          <button
            type="button"
            onClick={() => {
              onChange(true);
              setOpen(false);
            }}
            className="rounded-full bg-ink px-5 py-2.5 text-[13px] font-semibold text-white transition hover:bg-ink-800"
          >
            {PRIVACY_UI.agreeAndClose}
          </button>
        </div>
      </Modal>
    </div>
  );
}
