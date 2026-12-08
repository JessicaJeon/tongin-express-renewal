'use client';

import { Printer } from 'lucide-react';

/** 인쇄 버튼 — 인쇄 시 헤더·푸터·목차·버튼은 print:hidden 으로 빠진다 */
export default function PrintButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 px-4 py-2 text-[13px] font-semibold transition hover:border-ink print:hidden"
    >
      <Printer className="h-4 w-4" aria-hidden="true" /> {label}
    </button>
  );
}
