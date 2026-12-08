/**
 * 개발용 — 받는 곳이 설정되지 않았을 때 서버 콘솔에 접수 내용을 출력한다.
 * 운영(NODE_ENV=production)에서는 쓰지 않는다 (lib/inquiry/index.ts).
 */
import type { Sender } from '../types';
import { toSheetRow } from './sheet';

export const consoleSender: Sender = {
  name: 'console',
  configured: () => true,
  async send(payload) {
    const row = toSheetRow(payload);
    console.info(
      `\n[inquiry:dev] ${payload.receiptNo} → (시트 미설정, 콘솔 출력) 탭 "${row.sheet}"\n` +
        row.headers.map((h, i) => `  ${h}: ${row.values[i]?.replace(/\n/g, ' / ') ?? ''}`).join('\n') +
        '\n',
    );
    return { ok: true, id: 'console' };
  },
};
