/**
 * POST /api/inquiry — 견적·고객의소리·제휴문의 접수
 *
 * 순서: IP 요청 제한(분당 5회) → 크기 확인 → 허니팟 → 스키마 재검증 → 견적 재계산 → 접수번호 → 전달
 * 응답: { ok: true, receiptNo } | { ok: false, error: 'rate_limited' | 'invalid' | 'delivery_failed' | 'bad_request', fields? }
 */
import { calc } from '@/lib/estimate/calc';
import { fieldErrors, inquirySchema, todayKST } from '@/lib/forms/schema';
import { deliverInquiry } from '@/lib/inquiry';
import { rateLimit } from '@/lib/inquiry/rate-limit';
import { createReceiptNo } from '@/lib/inquiry/receipt';
import type { EstimateSnapshot, InquiryPayload } from '@/lib/inquiry/types';

const MAX_BODY = 16_000;
/** 사람에게는 보이지 않는 칸 — 값이 있으면 자동 입력(스팸)으로 본다 */
const HONEYPOT = 'website';

const json = (body: unknown, status = 200, headers?: HeadersInit) => Response.json(body, { status, headers });

function clientIp(request: Request): string {
  const fwd = request.headers.get('x-forwarded-for');
  return fwd?.split(',')[0]?.trim() || request.headers.get('x-real-ip') || 'unknown';
}

export async function POST(request: Request) {
  const limit = rateLimit(clientIp(request));
  if (!limit.ok) return json({ ok: false, error: 'rate_limited' }, 429, { 'Retry-After': String(limit.retryAfter) });

  const raw = await request.text();
  if (raw.length > MAX_BODY) return json({ ok: false, error: 'bad_request' }, 413);

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('not an object');
    body = parsed as Record<string, unknown>;
  } catch {
    return json({ ok: false, error: 'bad_request' }, 400);
  }

  const now = new Date();

  // 허니팟: 접수한 것처럼 응답하고 버린다 (봇이 실패를 학습하지 않도록)
  if (typeof body[HONEYPOT] === 'string' && body[HONEYPOT].trim() !== '') {
    console.warn('[inquiry] 허니팟 입력 — 접수하지 않음');
    return json({ ok: true, receiptNo: createReceiptNo(now) });
  }

  const result = inquirySchema(todayKST(now)).safeParse(body);
  if (!result.success) return json({ ok: false, error: 'invalid', fields: fieldErrors(result.error) }, 400);
  const data = result.data;

  // 견적 결과는 선택값(id)으로 서버에서 다시 계산 — 클라이언트가 보낸 금액은 받지 않는다
  let estimate: EstimateSnapshot | undefined;
  if (data.type === 'quote' && data.estimate) {
    const r = calc(data.estimate);
    estimate = {
      svc: data.estimate.svc,
      ...r.summary,
      pkg: r.pkg,
      priceText: `${r.priceText}원`,
      priceMin: r.priceMin,
      priceMax: r.priceMax,
      crew: r.crew,
    };
  }

  const source = typeof body.source === 'string' && body.source.startsWith('/') ? body.source.slice(0, 100) : undefined;
  const payload: InquiryPayload = {
    receiptNo: createReceiptNo(now),
    receivedAt: now.toISOString(),
    type: data.type,
    data,
    estimate,
    source,
  };

  const delivered = await deliverInquiry(payload);
  if (!delivered.ok) return json({ ok: false, error: 'delivery_failed' }, 502);
  return json({ ok: true, receiptNo: payload.receiptNo });
}
