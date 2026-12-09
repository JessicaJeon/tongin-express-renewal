'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, Check, Headset, Mail, PhoneCall, RotateCcw, Sparkles, X } from 'lucide-react';
import AddressInput from '@/components/forms/AddressInput';
import ConsentField from '@/components/forms/ConsentField';
import FormAlert from '@/components/forms/FormAlert';
import Honeypot from '@/components/forms/Honeypot';
import Reveal from '@/components/ui/Reveal';
import SectionTitle from '@/components/ui/SectionTitle';
import { buttonClass } from '@/components/ui/Button';
import { APPLY } from '@/content/home';
import { FORM_TEXT } from '@/content/forms/text';
import { useHomeEvent } from '@/hooks/useHomeEvent';
import { COMPANY } from '@/lib/company';
import { SERVICES } from '@/lib/estimate/data';
import type { EstimateSelectionInput } from '@/lib/events';
import { formatPhone } from '@/lib/forms/phone';
import { fieldErrors, quoteSchema, todayKST } from '@/lib/forms/schema';
import { submitInquiry } from '@/lib/forms/submit';
import PhoneLink from '@/components/ui/PhoneLink';

type Step = 1 | 2 | 3;
type Fields = { from: string; to: string; service: string; date: string; name: string; phone: string; memo: string; agree: boolean };
type FieldKey = keyof Fields;
type Errors = Partial<Record<FieldKey, string>>;

const EMPTY: Fields = { from: '', to: '', service: '', date: '', name: '', phone: '', memo: '', agree: false };
const STEP1_KEYS = ['from', 'to', 'service', 'date'] as const;

const FIELD = 'field w-full rounded-xl border border-ink/15 bg-hanji text-[14px]';

/* ===== 7. 3-STEP APPLY FORM (READY TO MOVE) — 접수: POST /api/inquiry (type: quote) ===== */
export default function ApplyForm() {
  const t = APPLY;
  const [step, setStep] = useState<Step>(1);
  const [f, setF] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [error1, setError1] = useState('');
  const [error2, setError2] = useState('');
  const [failMsg, setFailMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [website, setWebsite] = useState('');
  /** 견적 시뮬레이터 선택값 (서버가 금액을 다시 계산) + 화면 표시용 요약 */
  const [estimate, setEstimate] = useState<{ input: EstimateSelectionInput; text: string; price: string } | null>(null);
  const [prefillKey, setPrefillKey] = useState(0);
  const [receipt, setReceipt] = useState({ no: '', name: '' });
  const fromRef = useRef<HTMLInputElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);

  // 오늘 이전 날짜 선택 불가 (한국 날짜 기준, 서버 검사와 같음) — 현재 시각은 브라우저에서만 읽는다
  useEffect(() => {
    if (dateRef.current) dateRef.current.min = todayKST();
  }, []);

  useEffect(() => {
    if (step === 3) doneRef.current?.focus();
  }, [step]);

  const set = <K extends FieldKey>(key: K, value: Fields[K]) => {
    setF((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
  };

  // 견적 시뮬레이터 → 폼 자동 입력 (원본 est-apply). 금액이 아닌 선택값(id)을 함께 접수한다
  useHomeEvent('apply-estimate', (r) => {
    setF((prev) => ({ ...prev, service: r.input.svc }));
    setErrors((prev) => ({ ...prev, service: undefined }));
    setEstimate({
      input: r.input,
      text: `${r.svcLabel} · ${r.sizeLabel}${r.optLabels.length ? ' · ' + r.optLabels.join(', ') : ''}`,
      price: r.price,
    });
    setPrefillKey((k) => k + 1);
    setStep(1);
    document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => fromRef.current?.focus({ preventScroll: true }), 700);
  });

  const changeService = (id: string) => {
    set('service', id);
    // 견적기와 다른 서비스를 고르면 견적 조건은 함께 보내지 않는다
    if (estimate && estimate.input.svc !== id) setEstimate(null);
  };

  const body = () => ({ type: 'quote' as const, ...f, estimate: estimate?.input ?? null });

  const toStep2 = () => {
    const parsed = quoteSchema(todayKST())
      .pick({ from: true, to: true, service: true, date: true })
      .safeParse(f);
    if (!parsed.success) {
      const errs = fieldErrors(parsed.error) as Errors;
      setErrors(errs);
      setError1(t.errors.required);
      const first = STEP1_KEYS.find((k) => errs[k]);
      if (first) document.getElementById(`apply-${first}`)?.focus();
      return;
    }
    setErrors({});
    setError1('');
    setStep(2);
    window.setTimeout(() => nameRef.current?.focus(), 50);
  };

  const showErrors = (errs: Errors) => {
    setErrors(errs);
    if (STEP1_KEYS.some((k) => errs[k])) {
      setStep(1);
      setError1(t.errors.required);
      return;
    }
    setError2(FORM_TEXT.fixErrors);
    const first = (['name', 'phone', 'memo', 'agree'] as const).find((k) => errs[k]);
    if (first) window.setTimeout(() => document.getElementById(`apply-${first}`)?.focus(), 0);
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setFailMsg('');
    const parsed = quoteSchema(todayKST()).safeParse(body());
    if (!parsed.success) {
      showErrors(fieldErrors(parsed.error) as Errors);
      return;
    }
    setError2('');
    setSubmitting(true);
    const res = await submitInquiry({ ...body(), website });
    setSubmitting(false);
    if (res.ok) {
      setReceipt({ no: res.receiptNo, name: f.name.trim() });
      setStep(3);
      return;
    }
    // 실패해도 입력 내용은 그대로 둔다
    setFailMsg(res.message);
    if (res.fields) showErrors(res.fields as Errors);
  };

  const restart = () => {
    setF(EMPTY);
    setErrors({});
    setError1('');
    setError2('');
    setFailMsg('');
    setEstimate(null);
    setStep(1);
  };

  const err = (k: FieldKey) => (errors[k] ? ' err' : '');
  const fill = step === 1 ? '0%' : step === 2 ? '50%' : '100%';
  const serviceLabel = SERVICES.find((s) => s.id === f.service)?.label ?? '';

  const summary: [string, string][] = [
    [t.done.summaryLabels.service, serviceLabel],
    [t.done.summaryLabels.date, f.date],
    [t.done.summaryLabels.from, f.from],
    [t.done.summaryLabels.to, f.to],
    [t.done.summaryLabels.phone, f.phone],
    ...(estimate ? ([[t.done.summaryLabels.estimate, estimate.price]] as [string, string][]) : []),
  ];

  /** 필드 아래 오류 문구 */
  const fieldError = (k: FieldKey) =>
    errors[k] ? (
      <p id={`apply-${k}-err`} className="mt-1.5 text-[12px] text-red-600">
        {errors[k]}
      </p>
    ) : null;
  const describe = (k: FieldKey) => (errors[k] ? `apply-${k}-err` : undefined);

  return (
    <section id="apply" className="hero-bg relative overflow-hidden text-white">
      <div className="grid-lines pointer-events-none absolute inset-0" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-[0.9fr_1.1fr] lg:px-8 lg:py-28">
        <Reveal>
          <SectionTitle
            tone="dark"
            label={t.label}
            title={
              <>
                {t.titleLines[0]}
                <br />
                {t.titleLines[1]}
              </>
            }
            titleClassName="font-serif text-3xl font-bold leading-snug sm:text-[42px] sm:leading-[1.25]"
            description={t.description}
            descriptionClassName="mt-5 max-w-md text-[15px] leading-relaxed text-white/65"
          />
          <div className="mt-10 space-y-4">
            <div className="flex items-center gap-4">
              <span className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/5">
                <PhoneCall className="h-5 w-5 text-bronze-light" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs text-white/50">{t.contacts.phoneLabel}</p>
                <PhoneLink className="font-serif text-xl font-bold">
                  {COMPANY.phone}
                </PhoneLink>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/5">
                <Mail className="h-5 w-5 text-bronze-light" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs text-white/50">{t.contacts.emailLabel}</p>
                <a href={COMPANY.emailHref} className="font-semibold">
                  {COMPANY.email}
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="rounded-3xl bg-white p-6 text-ink shadow-2xl sm:p-9">
          {/* Stepper */}
          <div className="mb-8">
            <ol className="relative flex items-center justify-between" aria-label="신청 단계">
              <li className="absolute left-5 right-5 top-5 h-0.5 bg-ink/10" aria-hidden="true">
                <div className="step-bar-fill h-full bg-bronze" style={{ width: fill }} />
              </li>
              {t.steps.map((label, i) => {
                const k = (i + 1) as Step;
                const state = k < step ? 'done' : k === step ? 'active' : '';
                return (
                  <li key={label} className="relative z-10 flex flex-col items-center gap-2" aria-current={k === step ? 'step' : undefined}>
                    <span
                      className={`step-dot grid h-10 w-10 place-items-center rounded-full border-2 border-ink/15 bg-white text-sm font-bold${k > step ? ' text-ink/65' : ''}`}
                      data-state={state}
                    >
                      {k < step ? <Check className="h-4 w-4" aria-hidden="true" /> : k}
                    </span>
                    <span className={`text-xs font-semibold${k > step ? ' text-ink/65' : ''}`}>{label}</span>
                  </li>
                );
              })}
            </ol>
          </div>

          <form onSubmit={submit} noValidate aria-busy={submitting} className="relative">
            <Honeypot value={website} onChange={setWebsite} />
            {/* Step 1 */}
            <div className={`space-y-4${step === 1 ? '' : ' hidden'}`}>
              {estimate && (
                <div key={prefillKey} className="flash flex items-start gap-3 rounded-2xl border border-bronze/30 bg-bronze-pale/50 p-4 text-[13px]">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-bronze" aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-bronze-dark">{t.prefillTitle}</p>
                    <p className="mt-0.5 text-ink-700/80">
                      {estimate.text} — 예상 {estimate.price}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEstimate(null)}
                    aria-label={t.prefillRemove}
                    title={t.prefillRemove}
                    className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-ink/65 transition hover:bg-white hover:text-ink"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <AddressInput
                    id="apply-from"
                    label={t.fields.from.label}
                    value={f.from}
                    onChange={(v) => set('from', v)}
                    placeholder={t.fields.from.placeholder}
                    icon="from"
                    error={errors.from}
                    describedBy={describe('from')}
                    inputRef={fromRef}
                    fieldClassName={FIELD}
                  />
                  {fieldError('from')}
                </div>
                <div>
                  <AddressInput
                    id="apply-to"
                    label={t.fields.to.label}
                    value={f.to}
                    onChange={(v) => set('to', v)}
                    placeholder={t.fields.to.placeholder}
                    icon="to"
                    error={errors.to}
                    describedBy={describe('to')}
                    fieldClassName={FIELD}
                  />
                  {fieldError('to')}
                </div>
                <div>
                  <label htmlFor="apply-service" className="mb-1.5 block text-[13px] font-semibold">
                    {t.fields.service.label} <span className="text-bronze">*</span>
                  </label>
                  <select
                    id="apply-service"
                    required
                    value={f.service}
                    onChange={(e) => changeService(e.target.value)}
                    aria-invalid={errors.service ? true : undefined}
                    aria-describedby={describe('service')}
                    className={`${FIELD} appearance-none px-3.5 py-3${err('service')}`}
                  >
                    <option value="">{t.fields.service.placeholder}</option>
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                  {fieldError('service')}
                </div>
                <div>
                  <label htmlFor="apply-date" className="mb-1.5 block text-[13px] font-semibold">
                    {t.fields.date.label} <span className="text-bronze">*</span>
                  </label>
                  <input
                    id="apply-date"
                    ref={dateRef}
                    type="date"
                    required
                    value={f.date}
                    onChange={(e) => set('date', e.target.value)}
                    aria-invalid={errors.date ? true : undefined}
                    aria-describedby={describe('date')}
                    className={`${FIELD} px-3.5 py-3${err('date')}`}
                  />
                  {fieldError('date')}
                </div>
              </div>
              <p role="alert" className={`text-[13px] text-red-600${error1 ? '' : ' hidden'}`}>
                {error1}
              </p>
              <button type="button" onClick={toStep2} className={buttonClass('dark', { block: true, className: 'py-4 text-[15px]' })}>
                {t.buttons.next} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Step 2 */}
            <div className={`space-y-4${step === 2 ? '' : ' hidden'}`}>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="apply-name" className="mb-1.5 block text-[13px] font-semibold">
                    {t.fields.name.label} <span className="text-bronze">*</span>
                  </label>
                  <input
                    id="apply-name"
                    ref={nameRef}
                    required
                    maxLength={30}
                    value={f.name}
                    onChange={(e) => set('name', e.target.value)}
                    aria-invalid={errors.name ? true : undefined}
                    aria-describedby={describe('name')}
                    className={`${FIELD} px-3.5 py-3${err('name')}`}
                    placeholder={t.fields.name.placeholder}
                    autoComplete="name"
                  />
                  {fieldError('name')}
                </div>
                <div>
                  <label htmlFor="apply-phone" className="mb-1.5 block text-[13px] font-semibold">
                    {t.fields.phone.label} <span className="text-bronze">*</span>
                  </label>
                  <input
                    id="apply-phone"
                    type="tel"
                    required
                    inputMode="numeric"
                    maxLength={13}
                    value={f.phone}
                    onChange={(e) => set('phone', formatPhone(e.target.value))}
                    aria-invalid={errors.phone ? true : undefined}
                    aria-describedby={describe('phone')}
                    className={`${FIELD} px-3.5 py-3 tracking-wide${err('phone')}`}
                    placeholder={t.fields.phone.placeholder}
                    autoComplete="tel"
                  />
                  {fieldError('phone')}
                </div>
              </div>
              <div>
                <label htmlFor="apply-memo" className="mb-1.5 block text-[13px] font-semibold">
                  {t.fields.memo.label}
                </label>
                <textarea
                  id="apply-memo"
                  rows={4}
                  maxLength={1000}
                  value={f.memo}
                  onChange={(e) => set('memo', e.target.value)}
                  aria-invalid={errors.memo ? true : undefined}
                  aria-describedby={describe('memo')}
                  className={`${FIELD} resize-none px-3.5 py-3${err('memo')}`}
                  placeholder={t.fields.memo.placeholder}
                />
                {fieldError('memo')}
              </div>
              <ConsentField type="quote" id="apply-agree" label={t.fields.agree} checked={f.agree} onChange={(v) => set('agree', v)} error={errors.agree} />
              <p role="alert" className={`text-[13px] text-red-600${error2 && !failMsg ? '' : ' hidden'}`}>
                {error2}
              </p>
              {failMsg && <FormAlert message={failMsg} />}
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="flex items-center justify-center gap-1.5 rounded-full border border-ink/15 px-6 py-4 text-[15px] font-semibold transition hover:border-ink"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" /> {t.buttons.back}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className={buttonClass('primary', { block: true, className: 'flex-1 py-4 text-[15px] disabled:cursor-wait disabled:opacity-70' })}
                >
                  {submitting ? FORM_TEXT.submitting : t.buttons.submit}
                  {!submitting && <Check className="h-4 w-4" aria-hidden="true" />}
                </button>
              </div>
            </div>

            {/* Step 3 */}
            <div className={step === 3 ? '' : 'hidden'}>
              <div className="text-center">
                <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-bronze text-white shadow-glow">
                  <Check className="h-8 w-8" aria-hidden="true" />
                </div>
                <h3 ref={doneRef} tabIndex={-1} className="mt-5 font-serif text-2xl font-bold outline-none">
                  {t.done.title}
                </h3>
                <p className="mt-2 text-[14px] text-ink-700/80">
                  <span>{receipt.name || '고객'}</span>
                  {t.done.thanks}
                </p>
              </div>
              <div className="mt-7 rounded-2xl border border-ink/10 bg-hanji p-5">
                <div className="flex items-center justify-between border-b border-dashed border-ink/15 pb-4">
                  <span className="text-[13px] text-ink-700/80">{t.done.receiptLabel}</span>
                  <span className="font-serif text-lg font-bold tracking-wider text-bronze">{receipt.no}</span>
                </div>
                <dl className="mt-4 space-y-2 text-[13px]">
                  {summary.map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4">
                      <dt className="shrink-0 text-ink/65">{k}</dt>
                      <dd className="text-right font-medium">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="mt-4 flex items-start gap-3 rounded-2xl bg-ink p-5 text-white">
                <Headset className="mt-0.5 h-5 w-5 shrink-0 text-bronze-light" aria-hidden="true" />
                <p className="text-[14px] leading-relaxed">
                  {t.done.contactBefore}
                  <strong className="text-bronze-light">{COMPANY.phone}</strong>
                  {t.done.contactAfter}
                </p>
              </div>
              <button
                type="button"
                onClick={restart}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-full border border-ink/15 py-3.5 text-[14px] font-semibold transition hover:border-ink"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" /> {t.buttons.restart}
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
