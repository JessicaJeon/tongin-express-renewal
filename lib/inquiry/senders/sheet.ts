/**
 * 구글시트 전달 — Google Apps Script 웹앱(scripts/google-apps-script/Code.gs)으로 POST
 *
 * 보내는 형식: { secret, sheet, headers, values }
 *  - sheet   : 탭 이름 (견적 / 고객의소리 / 제휴문의 / 가맹문의)
 *  - headers : 탭이 비어 있을 때 첫 줄로 쓰는 열 이름
 *  - values  : 추가할 한 줄
 * 열 구성·이름은 이 파일에서만 정한다 (Code.gs 는 받은 그대로 한 줄 추가만 한다).
 *
 * 환경변수: SHEET_WEBHOOK_URL, SHEET_WEBHOOK_SECRET
 */
import type { AllianceInquiry, FranchiseInquiry, QuoteInquiry, VocInquiry } from '@/lib/forms/schema';
import { SERVICES } from '@/lib/estimate/data';
import { FRANCHISE_CONSENT } from '@/content/forms/privacy';
import type { InquiryPayload, Sender } from '../types';

type Row = { sheet: string; headers: string[]; values: string[] };

const TIMEOUT_MS = 10_000;

/** 시트에 보이는 접수일시 — 한국 시간 'YYYY-MM-DD HH:mm:ss' */
function kstDateTime(iso: string): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Seoul',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date(iso));
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  return `${get('year')}-${get('month')}-${get('day')} ${get('hour')}:${get('minute')}:${get('second')}`;
}

const AGREED = '동의';

function quoteRow(p: InquiryPayload, d: QuoteInquiry): Row {
  const e = p.estimate;
  const estimate = e
    ? [
        e.pkg,
        `${e.svcLabel} · ${e.sizeLabel}`,
        `옵션: ${e.optLabels.length ? e.optLabels.join(', ') : '없음'}`,
        `예상 ${e.priceText}`,
        `인력: ${e.crew.join(' + ')}`,
      ].join('\n')
    : '';
  return {
    sheet: '견적',
    headers: ['접수일시', '접수번호', '폼 종류', '이름', '연락처', '출발지', '도착지', '희망일', '서비스', '견적 결과', '메모', '동의 여부'],
    values: [
      kstDateTime(p.receivedAt),
      p.receiptNo,
      '견적',
      d.name,
      d.phone,
      d.from,
      d.to,
      d.date,
      SERVICES.find((s) => s.id === d.service)?.label ?? d.service,
      estimate,
      d.memo,
      d.agree ? AGREED : '',
    ],
  };
}

function vocRow(p: InquiryPayload, d: VocInquiry): Row {
  return {
    sheet: '고객의소리',
    headers: ['접수일시', '접수번호', '이름', '연락처', '이메일', '유형', '이용일', '내용', '동의'],
    values: [kstDateTime(p.receivedAt), p.receiptNo, d.name, d.phone, d.email, d.category, d.usedDate, d.content, d.agree ? AGREED : ''],
  };
}

function allianceRow(p: InquiryPayload, d: AllianceInquiry): Row {
  return {
    sheet: '제휴문의',
    headers: ['접수일시', '접수번호', '회사명', '담당자', '연락처', '이메일', '분야', '내용', '동의'],
    values: [kstDateTime(p.receivedAt), p.receiptNo, d.company, d.name, d.phone, d.email, d.field, d.content, d.agree ? AGREED : ''],
  };
}

function franchiseRow(p: InquiryPayload, d: FranchiseInquiry): Row {
  return {
    sheet: '가맹문의',
    headers: ['접수일시', '접수번호', '이름', '연락처', '이메일', '희망 지역', '관심 분야', '문의 내용', '개인정보 동의(필수)', '소식 수신 동의(선택)', '동의 일시', '동의 문구 버전'],
    values: [
      kstDateTime(p.receivedAt),
      p.receiptNo,
      d.name,
      d.phone,
      d.email,
      d.region,
      d.field,
      d.memo,
      d.agree ? AGREED : '',
      d.marketing ? AGREED : '미동의',
      // 동의 일시 = 서버가 접수를 받은 시각 (동의 체크 후 제출한 순간)
      kstDateTime(p.receivedAt),
      // 문구 버전은 서버의 현재 문구 기준 — 문구를 고치면 content/forms/privacy.ts 의 version 을 올린다
      FRANCHISE_CONSENT.version,
    ],
  };
}

export function toSheetRow(p: InquiryPayload): Row {
  const d = p.data;
  switch (d.type) {
    case 'quote':
      return quoteRow(p, d);
    case 'voc':
      return vocRow(p, d);
    case 'alliance':
      return allianceRow(p, d);
    case 'franchise':
      return franchiseRow(p, d);
  }
}

export const sheetSender: Sender = {
  name: 'sheet',
  configured: () => Boolean(process.env.SHEET_WEBHOOK_URL && process.env.SHEET_WEBHOOK_SECRET),
  async send(payload) {
    const url = process.env.SHEET_WEBHOOK_URL;
    const secret = process.env.SHEET_WEBHOOK_SECRET;
    if (!url || !secret) return { ok: false, error: 'SHEET_WEBHOOK_URL / SHEET_WEBHOOK_SECRET 미설정' };
    try {
      // Apps Script 웹앱은 302 로 결과 주소를 돌려주므로 redirect: 'follow'
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ secret, ...toSheetRow(payload) }),
        redirect: 'follow',
        signal: AbortSignal.timeout(TIMEOUT_MS),
        cache: 'no-store',
      });
      if (!res.ok) return { ok: false, error: `HTTP ${res.status}` };
      const body = (await res.json().catch(() => null)) as { ok?: boolean; row?: number; error?: string } | null;
      if (!body?.ok) return { ok: false, error: body?.error ?? '응답 형식 오류' };
      return { ok: true, id: body.row ? `row ${body.row}` : undefined };
    } catch (err) {
      return { ok: false, error: err instanceof Error ? err.message : String(err) };
    }
  },
};
