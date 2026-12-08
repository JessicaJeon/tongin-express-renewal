'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, Check, Flag, Headset, Mail, MapPin, PhoneCall, RotateCcw, Sparkles } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import SectionTitle from '@/components/ui/SectionTitle';
import { buttonClass } from '@/components/ui/Button';
import { APPLY } from '@/content/home';
import { useHomeEvent } from '@/hooks/useHomeEvent';
import { COMPANY } from '@/lib/company';
import { SERVICES } from '@/lib/estimate/data';

type Step = 1 | 2 | 3;
type Fields = { from: string; to: string; service: string; date: string; name: string; phone: string; memo: string; agree: boolean };
type FieldKey = keyof Fields;

const EMPTY: Fields = { from: '', to: '', service: '', date: '', name: '', phone: '', memo: '', agree: false };
const STEP1_REQUIRED: FieldKey[] = ['from', 'to', 'service', 'date'];

/** 전화번호 자동 하이픈 (원본 그대로: 02 지역번호 / 010 등) */
export function formatPhone(raw: string) {
  let v = raw.replace(/\D/g, '').slice(0, 11);
  if (v.startsWith('02')) {
    v = v.slice(0, 10);
    if (v.length > 5) v = v.length < 10 ? `${v.slice(0, 2)}-${v.slice(2, 5)}-${v.slice(5)}` : `${v.slice(0, 2)}-${v.slice(2, 6)}-${v.slice(6)}`;
    else if (v.length > 2) v = `${v.slice(0, 2)}-${v.slice(2)}`;
  } else {
    if (v.length > 7) v = v.length < 11 ? `${v.slice(0, 3)}-${v.slice(3, 6)}-${v.slice(6)}` : `${v.slice(0, 3)}-${v.slice(3, 7)}-${v.slice(7)}`;
    else if (v.length > 3) v = `${v.slice(0, 3)}-${v.slice(3)}`;
  }
  return v;
}

const ymd = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

const FIELD = 'field w-full rounded-xl border border-ink/15 bg-hanji text-[14px]';

/* ===== 7. 3-STEP APPLY FORM (READY TO MOVE) ===== */
export default function ApplyForm() {
  const t = APPLY;
  const [step, setStep] = useState<Step>(1);
  const [f, setF] = useState<Fields>(EMPTY);
  const [invalid, setInvalid] = useState<Partial<Record<FieldKey, boolean>>>({});
  const [error1, setError1] = useState('');
  const [error2, setError2] = useState('');
  const [prefill, setPrefill] = useState<string | null>(null);
  const [prefillKey, setPrefillKey] = useState(0);
  const [receipt, setReceipt] = useState({ no: '', name: '' });
  const fromRef = useRef<HTMLInputElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);

  // 오늘 이전 날짜 선택 불가 — 현재 시각은 브라우저에서만 읽는다 (cacheComponents: 렌더 중 new Date() 금지)
  useEffect(() => {
    if (dateRef.current) dateRef.current.min = ymd(new Date());
  }, []);

  const set = <K extends FieldKey>(key: K, value: Fields[K]) => {
    setF((prev) => ({ ...prev, [key]: value }));
    setInvalid((prev) => (prev[key] ? { ...prev, [key]: false } : prev));
  };

  // 견적 시뮬레이터 → 폼 자동 입력 (원본 est-apply)
  useHomeEvent('apply-estimate', (r) => {
    const memo = `[AI 견적 시뮬레이터] ${r.pkg}\n· 규모: ${r.sizeLabel}\n· 추가 옵션: ${r.optLabels.length ? r.optLabels.join(', ') : '없음'}\n· 예상 견적: ${r.price}\n· 추천 인력: ${r.crew}`;
    setF((prev) => ({ ...prev, service: r.svcLabel, memo }));
    setInvalid((prev) => ({ ...prev, service: false }));
    setPrefill(`${r.svcLabel} · ${r.sizeLabel}${r.optLabels.length ? ' · ' + r.optLabels.join(', ') : ''} — 예상 ${r.price}`);
    setPrefillKey((k) => k + 1);
    setStep(1);
    document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => fromRef.current?.focus({ preventScroll: true }), 700);
  });

  const toStep2 = () => {
    const bad: Partial<Record<FieldKey, boolean>> = {};
    STEP1_REQUIRED.forEach((k) => {
      if (!String(f[k]).trim()) bad[k] = true;
    });
    setInvalid(bad);
    if (Object.keys(bad).length) {
      setError1(t.errors.required);
      return;
    }
    setError1('');
    setStep(2);
    window.setTimeout(() => nameRef.current?.focus(), 50);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const nameBad = !f.name.trim();
    const phoneBad = f.phone.replace(/\D/g, '').length < 9;
    setInvalid({ name: nameBad, phone: phoneBad });
    if (nameBad || phoneBad) {
      setError2(nameBad ? t.errors.name : t.errors.phone);
      return;
    }
    if (!f.agree) {
      setError2(t.errors.agree);
      return;
    }
    setError2('');
    // TODO(5단계): app/api/inquiry 로 실제 접수 후 서버가 발급한 접수번호 사용
    const no = `TI-${ymd(new Date()).replace(/-/g, '')}-${String(Math.floor(Math.random() * 900) + 100)}`;
    setReceipt({ no, name: f.name.trim() });
    setStep(3);
  };

  const restart = () => {
    setF(EMPTY);
    setInvalid({});
    setError1('');
    setError2('');
    setPrefill(null);
    setStep(1);
  };

  const err = (k: FieldKey) => (invalid[k] ? ' err' : '');
  const fill = step === 1 ? '0%' : step === 2 ? '50%' : '100%';

  const summary: [string, string][] = [
    [t.done.summaryLabels.service, f.service],
    [t.done.summaryLabels.date, f.date],
    [t.done.summaryLabels.from, f.from],
    [t.done.summaryLabels.to, f.to],
    [t.done.summaryLabels.phone, f.phone],
  ];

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
                <a href={COMPANY.phoneHref} className="font-serif text-xl font-bold">
                  {COMPANY.phone}
                </a>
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
                      className={`step-dot grid h-10 w-10 place-items-center rounded-full border-2 border-ink/15 bg-white text-sm font-bold${k > step ? ' text-ink/40' : ''}`}
                      data-state={state}
                    >
                      {k < step ? <Check className="h-4 w-4" aria-hidden="true" /> : k}
                    </span>
                    <span className={`text-xs font-semibold${k > step ? ' text-ink/60' : ''}`}>{label}</span>
                  </li>
                );
              })}
            </ol>
          </div>

          <form onSubmit={submit} noValidate>
            {/* Step 1 */}
            <div className={`space-y-4${step === 1 ? '' : ' hidden'}`}>
              {prefill && (
                <div key={prefillKey} className="flash flex items-start gap-3 rounded-2xl border border-bronze/30 bg-bronze-pale/50 p-4 text-[13px]">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-bronze" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-bronze-dark">{t.prefillTitle}</p>
                    <p className="mt-0.5 text-ink-700/80">{prefill}</p>
                  </div>
                </div>
              )}
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-[13px] font-semibold">
                    {t.fields.from.label} <span className="text-bronze">*</span>
                  </span>
                  <div className="relative">
                    <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/30" aria-hidden="true" />
                    <input
                      ref={fromRef}
                      required
                      value={f.from}
                      onChange={(e) => set('from', e.target.value)}
                      aria-invalid={invalid.from || undefined}
                      aria-describedby={invalid.from ? 'err-1' : undefined}
                      className={`${FIELD} py-3 pl-10 pr-3${err('from')}`}
                      placeholder={t.fields.from.placeholder}
                    />
                  </div>
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[13px] font-semibold">
                    {t.fields.to.label} <span className="text-bronze">*</span>
                  </span>
                  <div className="relative">
                    <Flag className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/30" aria-hidden="true" />
                    <input
                      required
                      value={f.to}
                      onChange={(e) => set('to', e.target.value)}
                      aria-invalid={invalid.to || undefined}
                      aria-describedby={invalid.to ? 'err-1' : undefined}
                      className={`${FIELD} py-3 pl-10 pr-3${err('to')}`}
                      placeholder={t.fields.to.placeholder}
                    />
                  </div>
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[13px] font-semibold">
                    {t.fields.service.label} <span className="text-bronze">*</span>
                  </span>
                  <select
                    required
                    value={f.service}
                    onChange={(e) => set('service', e.target.value)}
                    aria-invalid={invalid.service || undefined}
                    aria-describedby={invalid.service ? 'err-1' : undefined}
                    className={`${FIELD} appearance-none px-3.5 py-3${err('service')}`}
                  >
                    <option value="">{t.fields.service.placeholder}</option>
                    {SERVICES.map((s) => (
                      <option key={s.id}>{s.label}</option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[13px] font-semibold">
                    {t.fields.date.label} <span className="text-bronze">*</span>
                  </span>
                  <input
                    ref={dateRef}
                    type="date"
                    required
                    value={f.date}
                    onChange={(e) => set('date', e.target.value)}
                    aria-invalid={invalid.date || undefined}
                    aria-describedby={invalid.date ? 'err-1' : undefined}
                    className={`${FIELD} px-3.5 py-3${err('date')}`}
                  />
                </label>
              </div>
              <p id="err-1" role="alert" className={`text-[13px] text-red-600${error1 ? '' : ' hidden'}`}>
                {error1}
              </p>
              <button type="button" onClick={toStep2} className={buttonClass('dark', { block: true, className: 'py-4 text-[15px]' })}>
                {t.buttons.next} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Step 2 */}
            <div className={`space-y-4${step === 2 ? '' : ' hidden'}`}>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-[13px] font-semibold">
                    {t.fields.name.label} <span className="text-bronze">*</span>
                  </span>
                  <input
                    ref={nameRef}
                    required
                    value={f.name}
                    onChange={(e) => set('name', e.target.value)}
                    aria-invalid={invalid.name || undefined}
                    aria-describedby={invalid.name ? 'err-2' : undefined}
                    className={`${FIELD} px-3.5 py-3${err('name')}`}
                    placeholder={t.fields.name.placeholder}
                    autoComplete="name"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[13px] font-semibold">
                    {t.fields.phone.label} <span className="text-bronze">*</span>
                  </span>
                  <input
                    required
                    inputMode="numeric"
                    maxLength={13}
                    value={f.phone}
                    onChange={(e) => set('phone', formatPhone(e.target.value))}
                    aria-invalid={invalid.phone || undefined}
                    aria-describedby={invalid.phone ? 'err-2' : undefined}
                    className={`${FIELD} px-3.5 py-3 tracking-wide${err('phone')}`}
                    placeholder={t.fields.phone.placeholder}
                    autoComplete="tel"
                  />
                </label>
              </div>
              <label className="block">
                <span className="mb-1.5 block text-[13px] font-semibold">{t.fields.memo.label}</span>
                <textarea
                  rows={4}
                  value={f.memo}
                  onChange={(e) => set('memo', e.target.value)}
                  className={`${FIELD} resize-none px-3.5 py-3`}
                  placeholder={t.fields.memo.placeholder}
                />
              </label>
              <label className="flex items-start gap-2.5 text-[13px] text-ink-700/80">
                <input
                  type="checkbox"
                  checked={f.agree}
                  onChange={(e) => set('agree', e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[#9A6B32]"
                />
                <span>{t.fields.agree}</span>
              </label>
              <p id="err-2" role="alert" className={`text-[13px] text-red-600${error2 ? '' : ' hidden'}`}>
                {error2}
              </p>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="flex items-center justify-center gap-1.5 rounded-full border border-ink/15 px-6 py-4 text-[15px] font-semibold transition hover:border-ink"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" /> {t.buttons.back}
                </button>
                <button type="submit" className={buttonClass('primary', { block: true, className: 'flex-1 py-4 text-[15px]' })}>
                  {t.buttons.submit} <Check className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Step 3 */}
            <div className={step === 3 ? '' : 'hidden'}>
              <div className="text-center">
                <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-bronze text-white shadow-glow">
                  <Check className="h-8 w-8" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-serif text-2xl font-bold">{t.done.title}</h3>
                <p className="mt-2 text-[14px] text-ink-700/70">
                  <span>{receipt.name || '고객'}</span>
                  {t.done.thanks}
                </p>
              </div>
              <div className="mt-7 rounded-2xl border border-ink/10 bg-hanji p-5">
                <div className="flex items-center justify-between border-b border-dashed border-ink/15 pb-4">
                  <span className="text-[13px] text-ink-700/70">{t.done.receiptLabel}</span>
                  <span className="font-serif text-lg font-bold tracking-wider text-bronze">{receipt.no}</span>
                </div>
                <dl className="mt-4 space-y-2 text-[13px]">
                  {summary.map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4">
                      <dt className="shrink-0 text-ink/50">{k}</dt>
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
