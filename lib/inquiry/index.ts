/**
 * 접수 전달 — 환경변수 INQUIRY_TARGET 으로 보낼 곳을 고른다.
 *   INQUIRY_TARGET=sheet       구글시트만
 *   INQUIRY_TARGET=cs          CS 시스템만
 *   INQUIRY_TARGET=sheet,cs    둘 다 (하나라도 성공하면 접수 성공, 실패한 곳은 서버 로그)
 *
 * 개발 중(NODE_ENV !== 'production')에 보낼 곳이 하나도 설정되지 않았으면 콘솔에 출력한다.
 * 운영에서 설정이 없으면 실패로 처리한다 (접수가 조용히 사라지지 않도록).
 */
import { consoleSender } from './senders/console';
import { csSender } from './senders/cs';
import { sheetSender } from './senders/sheet';
import type { InquiryPayload, Sender } from './types';

export type { InquiryPayload } from './types';

const REGISTRY: Record<string, Sender> = {
  sheet: sheetSender,
  cs: csSender,
};

export function resolveSenders(target = process.env.INQUIRY_TARGET ?? ''): Sender[] {
  const names = target
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
  const senders: Sender[] = [];
  for (const n of new Set(names)) {
    const s = REGISTRY[n];
    if (!s) console.error(`[inquiry] INQUIRY_TARGET 에 알 수 없는 값: "${n}" (sheet | cs)`);
    else if (!s.configured()) console.error(`[inquiry] ${n} 전달에 필요한 환경변수가 없습니다`);
    else senders.push(s);
  }
  if (senders.length === 0 && process.env.NODE_ENV !== 'production') return [consoleSender];
  return senders;
}

export type DeliverResult = { ok: boolean; delivered: string[]; failed: string[] };

export async function deliverInquiry(payload: InquiryPayload): Promise<DeliverResult> {
  const senders = resolveSenders();
  if (senders.length === 0) {
    console.error(`[inquiry] ${payload.receiptNo} 보낼 곳이 설정되지 않았습니다 (INQUIRY_TARGET)`);
    return { ok: false, delivered: [], failed: [] };
  }
  const results = await Promise.allSettled(senders.map((s) => s.send(payload)));
  const delivered: string[] = [];
  const failed: string[] = [];
  results.forEach((r, i) => {
    const name = senders[i].name;
    if (r.status === 'fulfilled' && r.value.ok) delivered.push(name);
    else {
      failed.push(name);
      const reason = r.status === 'rejected' ? r.reason : r.value.error;
      console.error(`[inquiry] ${payload.receiptNo} → ${name} 전달 실패:`, reason instanceof Error ? reason.message : reason);
    }
  });
  return { ok: delivered.length > 0, delivered, failed };
}
