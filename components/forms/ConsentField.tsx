'use client';

import { useState } from 'react';
import Link from 'next/link';
import Modal from '@/components/ui/Modal';
import { PRIVACY_NOTICE, PRIVACY_UI, type ConsentDoc } from '@/content/forms/privacy';
import { FORM_TEXT } from '@/content/forms/text';
import type { InquiryType } from '@/lib/forms/schema';

type Props = {
  type: InquiryType;
  id: string;
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  error?: string;
  /** 정식 동의 전문 — 있으면 팝업에 이 문서를 그대로 보여 준다 (없으면 PRIVACY_NOTICE[type] 요약 표) */
  doc?: ConsentDoc;
};

/** 개인정보 동의 체크박스 + 전문 보기 모달 (필수 · 선택 모두) */
export default function ConsentField({ type, id, label, checked, onChange, error, doc }: Props) {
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

      <Modal open={open} onClose={() => setOpen(false)} title={doc?.title ?? FORM_TEXT.agreeTitle} closeLabel={FORM_TEXT.close}>
        {doc ? (
          <ConsentDocBody doc={doc} />
        ) : (
        <>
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
        {notice.draft && <p className="mt-2 text-[12px] text-ink/65">{PRIVACY_UI.draftNote}</p>}
        </>
        )}
        <div className={`mt-6 flex flex-wrap items-center gap-3 ${doc ? 'justify-end' : 'justify-between'}`}>
          {!doc && (
            <Link href="/privacy" className="border-b border-ink/30 text-[13px] font-semibold transition hover:border-bronze hover:text-bronze">
              {PRIVACY_UI.policyLink}
            </Link>
          )}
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

/** 정식 동의 전문 — 번호 항목을 그대로, 모바일에서도 읽기 쉽게 */
function ConsentDocBody({ doc }: { doc: ConsentDoc }) {
  return (
    <div className="text-[14px] leading-relaxed text-ink-700">
      {doc.intro && <p>{doc.intro}</p>}
      <ol className={`divide-y divide-ink/10 rounded-2xl border border-ink/10 bg-hanji ${doc.intro ? 'mt-4' : ''}`}>
        {doc.sections.map((sec) => (
          <li key={sec.heading} className="px-5 py-4">
            <p className="text-[13px] font-semibold text-bronze">{sec.heading}</p>
            {sec.body.map((line) => (
              <p key={line} className="mt-1">
                {line}
              </p>
            ))}
          </li>
        ))}
      </ol>
      {doc.outro && (
        <p className="mt-4 text-[13px] text-ink-700/80">
          {doc.outro.before}
          <Link href="/privacy" target="_blank" rel="noopener" className="border-b border-ink/30 font-semibold text-ink transition hover:border-bronze hover:text-bronze">
            {doc.outro.link}
            <span className="sr-only"> (새 창)</span>
          </Link>
          {doc.outro.after}
        </p>
      )}
    </div>
  );
}
