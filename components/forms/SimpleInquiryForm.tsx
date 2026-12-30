'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Globe, Mail, MessageCircle, PhoneCall, RotateCcw } from 'lucide-react';
import ConsentField from '@/components/forms/ConsentField';
import FormAlert from '@/components/forms/FormAlert';
import Honeypot from '@/components/forms/Honeypot';
import Reveal from '@/components/ui/Reveal';
import SectionTitle from '@/components/ui/SectionTitle';
import { buttonClass } from '@/components/ui/Button';
import { ALLIANCE_FORM, FORM_SIDE, FORM_TEXT, FRANCHISE_FORM, VOC_FORM, type SimpleField } from '@/content/forms/text';
import { COMPANY, FAMILY_SITES, FRANCHISE_CONTACT } from '@/lib/company';
import { FRANCHISE_CONSENT } from '@/content/forms/privacy';
import { formatPhone } from '@/lib/forms/phone';
import { fieldErrors, simpleSchema, todayKST } from '@/lib/forms/schema';
import { submitInquiry } from '@/lib/forms/submit';
import PhoneLink from '@/components/ui/PhoneLink';

type Kind = 'voc' | 'alliance' | 'franchise';

const CONFIG = { voc: VOC_FORM, alliance: ALLIANCE_FORM, franchise: FRANCHISE_FORM } as const;
const PARTNERS_URL = FAMILY_SITES.find((s) => s.name === '통인익스프레스 가맹')?.url;
const FIELD = 'field w-full rounded-xl border border-ink/15 bg-hanji text-[14px]';

const emptyValues = (fields: readonly SimpleField[]) => Object.fromEntries(fields.map((f) => [f.name, ''])) as Record<string, string>;

/** 고객의소리 · 제휴문의 · 가맹 상담 접수 폼 — 항목은 content/forms/text.ts 데이터로 그린다 */
export default function SimpleInquiryForm({ type, id }: { type: Kind; id?: string }) {
  const t = CONFIG[type];
  const fields = t.fields as readonly SimpleField[];
  const [values, setValues] = useState(() => emptyValues(fields));
  const [agree, setAgree] = useState(false);
  /** [선택] 가맹 소식 수신 동의 — 가맹 폼에만, 처음엔 꺼진 상태 */
  const [marketing, setMarketing] = useState(false);
  const [website, setWebsite] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'done'>('idle');
  const [failMsg, setFailMsg] = useState('');
  const [receiptNo, setReceiptNo] = useState('');
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);

  // 이용 일자는 오늘까지만 — 현재 날짜는 브라우저에서만 읽는다
  useEffect(() => {
    formRef.current?.querySelectorAll<HTMLInputElement>('input[type="date"]').forEach((el) => (el.max = todayKST()));
  }, []);

  useEffect(() => {
    if (status === 'done') doneRef.current?.focus();
  }, [status]);

  const set = (name: string, v: string) => {
    setValues((prev) => ({ ...prev, [name]: v }));
    setErrors((prev) => (prev[name] ? { ...prev, [name]: '' } : prev));
  };

  const focusFirstError = (errs: Record<string, string>) => {
    const first = [...fields.map((f) => f.name), 'agree'].find((n) => errs[n]);
    if (first) document.getElementById(`${type}-${first}`)?.focus();
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === 'submitting') return;
    setFailMsg('');
    const body = type === 'franchise' ? { type, ...values, agree, marketing } : { type, ...values, agree };
    const parsed = simpleSchema(type).safeParse(body);
    if (!parsed.success) {
      const errs = fieldErrors(parsed.error);
      setErrors(errs);
      focusFirstError(errs);
      return;
    }
    setErrors({});
    setStatus('submitting');
    const res = await submitInquiry({ ...body, website });
    if (res.ok) {
      setReceiptNo(res.receiptNo);
      setStatus('done');
      return;
    }
    setStatus('idle');
    setFailMsg(res.message);
    if (res.fields) {
      setErrors(res.fields);
      focusFirstError(res.fields);
    }
  };

  const restart = () => {
    setValues(emptyValues(fields));
    setAgree(false);
    setMarketing(false);
    setErrors({});
    setFailMsg('');
    setReceiptNo('');
    setStatus('idle');
  };

  return (
    <section id={id} className="hanji-texture">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-[0.8fr_1.2fr] lg:px-8 lg:py-28">
        <Reveal>
          <SectionTitle label={t.label} title={t.title} description={t.description} />
          {type === 'franchise' ? (
            <div className="mt-10 rounded-3xl border border-ink/10 bg-white p-6">
              <p className="text-[13px] font-semibold text-ink-700">{FRANCHISE_FORM.side.title}</p>
              <ul className="mt-4 space-y-4">
                <li className="flex items-center gap-4">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-hanji-deep">
                    <PhoneCall className="h-4 w-4 text-bronze" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs text-ink/65">{FRANCHISE_CONTACT.label}</p>
                    <PhoneLink phone={FRANCHISE_CONTACT.phone} label={FRANCHISE_CONTACT.label} className="font-serif text-lg font-bold">
                      {FRANCHISE_CONTACT.display}
                    </PhoneLink>
                  </div>
                </li>
                {PARTNERS_URL && (
                  <li className="flex items-center gap-4">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-hanji-deep">
                      <Globe className="h-4 w-4 text-bronze" aria-hidden="true" />
                    </span>
                    <a href={PARTNERS_URL} target="_blank" rel="noopener" className="flex items-center gap-1 text-[14px] font-semibold hover:text-bronze">
                      {FRANCHISE_FORM.side.partnerLabel} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      <span className="sr-only">{FRANCHISE_FORM.side.newTab}</span>
                    </a>
                  </li>
                )}
              </ul>
            </div>
          ) : (
          <div className="mt-10 rounded-3xl border border-ink/10 bg-white p-6">
            <p className="text-[13px] font-semibold text-ink-700">{FORM_SIDE.title}</p>
            <ul className="mt-4 space-y-4">
              <li className="flex items-center gap-4">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-hanji-deep">
                  <PhoneCall className="h-4 w-4 text-bronze" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs text-ink/65">{FORM_SIDE.phoneLabel}</p>
                  <PhoneLink className="font-serif text-lg font-bold">
                    {COMPANY.phone}
                  </PhoneLink>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-hanji-deep">
                  <MessageCircle className="h-4 w-4 text-bronze" aria-hidden="true" />
                </span>
                <a href={COMPANY.kakao} target="_blank" rel="noopener" className="text-[14px] font-semibold hover:text-bronze">
                  {FORM_SIDE.kakaoLabel}
                </a>
              </li>
              <li className="flex items-center gap-4">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-hanji-deep">
                  <Mail className="h-4 w-4 text-bronze" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs text-ink/65">{FORM_SIDE.emailLabel}</p>
                  <a href={COMPANY.emailHref} className="text-[14px] font-semibold hover:text-bronze">
                    {COMPANY.email}
                  </a>
                </div>
              </li>
            </ul>
          </div>
          )}
        </Reveal>

        <Reveal delay={0.1} className="relative rounded-3xl border border-ink/10 bg-white p-6 sm:p-9">
          {status === 'done' ? (
            <div className="text-center">
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-bronze text-white shadow-glow">
                <Check className="h-8 w-8" aria-hidden="true" />
              </div>
              <h3 ref={doneRef} tabIndex={-1} className="mt-5 font-serif text-2xl font-bold outline-none">
                {t.doneTitle}
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-ink-700/80">{t.doneDesc}</p>
              <div className="mx-auto mt-7 flex max-w-sm items-center justify-between rounded-2xl border border-ink/10 bg-hanji p-5">
                <span className="text-[13px] text-ink-700/80">{FORM_TEXT.receiptLabel}</span>
                <span className="font-serif text-lg font-bold tracking-wider text-bronze">{receiptNo}</span>
              </div>
              <button
                type="button"
                onClick={restart}
                className="mx-auto mt-6 flex items-center justify-center gap-2 rounded-full border border-ink/15 px-6 py-3.5 text-[14px] font-semibold transition hover:border-ink"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" /> {t.again}
              </button>
            </div>
          ) : (
            <form ref={formRef} onSubmit={submit} noValidate aria-busy={status === 'submitting'} className="space-y-5">
              <Honeypot value={website} onChange={setWebsite} />
              <div className="grid gap-4 sm:grid-cols-2">
                {fields.map((f) => (
                  <Field key={f.name} type={type} field={f} value={values[f.name] ?? ''} error={errors[f.name]} onChange={(v) => set(f.name, v)} />
                ))}
              </div>
              <ConsentField
                type={type}
                id={`${type}-agree`}
                label={t.agree}
                checked={agree}
                onChange={(v) => {
                  setAgree(v);
                  setErrors((prev) => (prev.agree ? { ...prev, agree: '' } : prev));
                }}
                error={errors.agree}
                doc={type === 'franchise' ? FRANCHISE_CONSENT.required : undefined}
              />
              {type === 'franchise' && (
                <ConsentField
                  type={type}
                  id="franchise-marketing"
                  label={FRANCHISE_FORM.marketingAgree}
                  checked={marketing}
                  onChange={setMarketing}
                  doc={FRANCHISE_CONSENT.marketing}
                />
              )}
              {failMsg && <FormAlert message={failMsg} />}
              <button
                type="submit"
                disabled={status === 'submitting'}
                className={buttonClass('primary', { block: true, className: 'py-4 text-[15px] disabled:cursor-wait disabled:opacity-70' })}
              >
                {status === 'submitting' ? FORM_TEXT.submitting : t.submit}
                {status !== 'submitting' && <Check className="h-4 w-4" aria-hidden="true" />}
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}

function Field({ type, field: f, value, error, onChange }: { type: Kind; field: SimpleField; value: string; error?: string; onChange: (v: string) => void }) {
  const id = `${type}-${f.name}`;
  const errId = `${id}-err`;
  const common = {
    id,
    name: f.name,
    value,
    required: f.required,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? errId : undefined,
  } as const;
  const cls = `${FIELD} px-3.5 py-3${error ? ' err' : ''}`;

  return (
    <div className={f.wide ? 'sm:col-span-2' : undefined}>
      <label htmlFor={id} className="mb-1.5 flex items-center gap-1.5 text-[13px] font-semibold">
        {f.label}
        {f.required ? <span className="text-bronze">*</span> : <span className="text-[11px] font-normal text-ink/65">({FORM_TEXT.optional})</span>}
      </label>
      {f.kind === 'textarea' ? (
        <textarea {...common} rows={6} maxLength={f.maxLength} onChange={(e) => onChange(e.target.value)} className={`${cls} resize-y`} placeholder={f.placeholder} />
      ) : f.kind === 'select' ? (
        <select {...common} onChange={(e) => onChange(e.target.value)} className={`${cls} appearance-none`}>
          <option value="">{FORM_TEXT.selectPlaceholder}</option>
          {f.options?.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      ) : (
        <input
          {...common}
          type={f.kind}
          inputMode={f.kind === 'tel' ? 'numeric' : undefined}
          maxLength={f.kind === 'tel' ? 13 : f.maxLength}
          autoComplete={f.autoComplete}
          onChange={(e) => onChange(f.kind === 'tel' ? formatPhone(e.target.value) : e.target.value)}
          className={`${cls}${f.kind === 'tel' ? ' tracking-wide' : ''}`}
          placeholder={f.placeholder}
        />
      )}
      {error && (
        <p id={errId} className="mt-1.5 text-[12px] text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
