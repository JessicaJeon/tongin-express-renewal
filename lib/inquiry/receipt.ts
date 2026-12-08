/** 접수번호 — TI-YYYYMMDD-XXXX (한국 날짜 + 헷갈리는 글자 0/O·1/I 를 뺀 4자리) */
import { todayKST } from '@/lib/forms/schema';

const ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'; // 32자 → 4자리 약 100만 가지

export function createReceiptNo(now: Date = new Date()): string {
  const bytes = crypto.getRandomValues(new Uint8Array(4));
  const code = Array.from(bytes, (b) => ALPHABET[b % ALPHABET.length]).join('');
  return `TI-${todayKST(now).replace(/-/g, '')}-${code}`;
}
