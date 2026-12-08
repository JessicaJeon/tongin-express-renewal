/** 브라우저 → POST /api/inquiry (폼 컴포넌트 공용) */
import { FORM_TEXT } from '@/content/forms/text';

export type SubmitOutcome =
  | { ok: true; receiptNo: string }
  | { ok: false; message: string; fields?: Record<string, string> };

export async function submitInquiry(body: Record<string, unknown>): Promise<SubmitOutcome> {
  try {
    const res = await fetch('/api/inquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...body, source: window.location.pathname }),
    });
    const data = (await res.json().catch(() => null)) as
      | { ok: true; receiptNo: string }
      | { ok: false; error?: string; fields?: Record<string, string> }
      | null;
    if (data?.ok && data.receiptNo) return { ok: true, receiptNo: data.receiptNo };
    if (res.status === 429) return { ok: false, message: FORM_TEXT.rateLimited };
    if (data && !data.ok && data.error === 'invalid' && data.fields) return { ok: false, message: FORM_TEXT.fixErrors, fields: data.fields };
    return { ok: false, message: FORM_TEXT.fail };
  } catch {
    return { ok: false, message: FORM_TEXT.fail };
  }
}
