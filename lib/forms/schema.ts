/**
 * 접수 폼 스키마 (zod) — 클라이언트 폼과 서버 API(app/api/inquiry)가 같은 스키마를 쓴다.
 * 폼 종류는 type 으로 구분: quote(견적) | voc(고객의소리) | alliance(제휴문의) | franchise(가맹 상담)
 *
 * '과거 날짜 불가' 검사는 기준일(today, 'YYYY-MM-DD')을 인자로 받는다.
 * 렌더링 중 Date 사용 금지 규칙 때문에 기준일은 호출하는 쪽(이벤트 핸들러·Route Handler)에서 todayKST()로 구해 넘긴다.
 */
import { z } from 'zod';
import { FORM_MSG, VOC_CATEGORIES, ALLIANCE_FIELDS, FRANCHISE_FIELDS, FRANCHISE_REGIONS } from '@/content/forms/text';
import type { OptionId, ServiceId } from '@/lib/estimate/data';
import { PHONE_RE } from './phone';

export const INQUIRY_TYPES = ['quote', 'voc', 'alliance', 'franchise'] as const;
export type InquiryType = (typeof INQUIRY_TYPES)[number];

/* lib/estimate/data.ts 의 id 와 같아야 한다 (satisfies 로 어긋나면 타입 오류) */
const SERVICE_IDS = ['home', 'office', 'storage', 'overseas', 'mini', 'care'] as const satisfies readonly ServiceId[];
const OPTION_IDS = ['clean', 'organize', 'store', 'ladder'] as const satisfies readonly OptionId[];

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const isRealDate = (v: string) => DATE_RE.test(v) && !Number.isNaN(Date.parse(`${v}T00:00:00Z`));

/** 한국 시간 기준 오늘 'YYYY-MM-DD' — 이벤트 핸들러·useEffect·Route Handler 안에서만 호출 */
export function todayKST(now: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
}

/* ---------- 공통 필드 ---------- */

const text = (max: number, msg: string) => z.string().trim().min(1, msg).max(max, FORM_MSG.tooLong(max));

const name = text(30, FORM_MSG.name);
const phone = z.string().trim().regex(PHONE_RE, FORM_MSG.phone);
const emailRequired = z.string().trim().max(100, FORM_MSG.tooLong(100)).pipe(z.email(FORM_MSG.email));
const emailOptional = z
  .string()
  .trim()
  .max(100, FORM_MSG.tooLong(100))
  .refine((v) => v === '' || z.email().safeParse(v).success, FORM_MSG.email);
const content = z.string().trim().min(10, FORM_MSG.content).max(2000, FORM_MSG.tooLong(2000));
const agree = z.literal(true, { error: FORM_MSG.agree });

/** 견적 시뮬레이터 선택값 — 금액은 받지 않고 서버가 calc()로 다시 계산한다 */
export const estimateInputSchema = z.object({
  svc: z.enum(SERVICE_IDS),
  size: z.literal([0, 1, 2, 3]),
  opts: z.array(z.enum(OPTION_IDS)).max(OPTION_IDS.length),
});
export type EstimateSelection = z.infer<typeof estimateInputSchema>;

/* ---------- 폼별 스키마 ---------- */

export const quoteSchema = (today: string) =>
  z.object({
    type: z.literal('quote'),
    from: text(200, FORM_MSG.address),
    to: text(200, FORM_MSG.address),
    service: z.enum(SERVICE_IDS, { error: FORM_MSG.service }),
    date: z
      .string()
      .trim()
      .refine(isRealDate, FORM_MSG.date)
      .refine((v) => !isRealDate(v) || v >= today, FORM_MSG.datePast),
    name,
    phone,
    memo: z.string().trim().max(1000, FORM_MSG.tooLong(1000)).default(''),
    agree,
    estimate: estimateInputSchema.nullish(),
  });

export const vocSchema = () =>
  z.object({
    type: z.literal('voc'),
    name,
    phone,
    email: emailOptional.default(''),
    category: z.enum(VOC_CATEGORIES, { error: FORM_MSG.select }),
    usedDate: z
      .string()
      .trim()
      .refine((v) => v === '' || isRealDate(v), FORM_MSG.date)
      .default(''),
    content,
    agree,
  });

export const allianceSchema = () =>
  z.object({
    type: z.literal('alliance'),
    company: text(60, FORM_MSG.company),
    name,
    phone,
    email: emailRequired,
    field: z.enum(ALLIANCE_FIELDS, { error: FORM_MSG.select }),
    content,
    agree,
  });

export const franchiseSchema = () =>
  z.object({
    type: z.literal('franchise'),
    name,
    phone,
    region: z.enum(FRANCHISE_REGIONS, { error: FORM_MSG.select }),
    field: z.enum(FRANCHISE_FIELDS, { error: FORM_MSG.select }),
    email: emailOptional.default(''),
    memo: z.string().trim().max(1000, FORM_MSG.tooLong(1000)).default(''),
    agree,
    /** [선택] 가맹 소식·혜택 안내 수신 동의 — 체크하지 않아도 접수된다 */
    marketing: z.boolean().default(false),
  });

export const inquirySchema = (today: string) =>
  z.discriminatedUnion('type', [quoteSchema(today), vocSchema(), allianceSchema(), franchiseSchema()]);

export type QuoteInquiry = z.output<ReturnType<typeof quoteSchema>>;
export type VocInquiry = z.output<ReturnType<typeof vocSchema>>;
export type AllianceInquiry = z.output<ReturnType<typeof allianceSchema>>;
export type FranchiseInquiry = z.output<ReturnType<typeof franchiseSchema>>;
export type InquiryData = z.output<ReturnType<typeof inquirySchema>>;

/** 단순 폼(고객의소리·제휴문의·가맹 상담) 스키마 선택 */
export const simpleSchema = (type: 'voc' | 'alliance' | 'franchise') =>
  type === 'voc' ? vocSchema() : type === 'alliance' ? allianceSchema() : franchiseSchema();

/** zod 오류 → { 필드명: 첫 번째 메시지 } (폼 화면·API 응답 공용) */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? '_');
    if (!(key in out)) out[key] = issue.message;
  }
  return out;
}
