import { PhoneCall } from 'lucide-react';
import { FORM_TEXT } from '@/content/forms/text';
import { COMPANY } from '@/lib/company';
import PhoneLink from '@/components/ui/PhoneLink';

/** 서버 접수 실패 안내 — 입력 내용은 그대로 두고 전화 문의를 안내한다 */
export default function FormAlert({ message }: { message: string }) {
  return (
    <div role="alert" className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-[13px] text-ink">
      <PhoneCall className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
      <div>
        <p className="font-semibold text-red-700">{FORM_TEXT.failTitle}</p>
        <p className="mt-0.5 leading-relaxed text-ink-700">{message}</p>
        <PhoneLink className="mt-1.5 inline-block font-serif text-base font-bold text-ink underline-offset-2 hover:underline">
          {COMPANY.phone}
        </PhoneLink>
      </div>
    </div>
  );
}
