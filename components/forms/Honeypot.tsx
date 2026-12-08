import { FORM_TEXT } from '@/content/forms/text';

/** 스팸 방지 칸 — 사람에게는 보이지 않고 화면낭독기·키보드 이동에서도 빠진다. 값이 있으면 서버가 접수하지 않는다 */
export default function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute -left-[9999px] top-0 h-px w-px overflow-hidden">
      <label>
        {FORM_TEXT.honeypot}
        <input type="text" name="website" tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} />
      </label>
    </div>
  );
}
