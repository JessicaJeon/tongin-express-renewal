'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpFromLine,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  Cpu,
  Globe2,
  Home,
  LayoutGrid,
  Package,
  RotateCcw,
  Sparkles,
  SprayCan,
  Truck,
  Users,
  Warehouse,
  type LucideIcon,
} from 'lucide-react';
import EstimatorAiBox from '@/components/home/EstimatorAiBox';
import Reveal from '@/components/ui/Reveal';
import SectionTitle from '@/components/ui/SectionTitle';
import { buttonClass } from '@/components/ui/Button';
import { ESTIMATOR } from '@/content/home';
import { useHomeEvent } from '@/hooks/useHomeEvent';
import type { ParsedEstimate } from '@/lib/estimate/ai-parse';
import { calc } from '@/lib/estimate/calc';
import {
  DEFAULT_SERVICE,
  DEFAULT_SIZE,
  OPTIONS,
  SERVICES,
  SIZES,
  type IconName,
  type OptionId,
  type ServiceId,
  type SizeId,
  isServiceId,
} from '@/lib/estimate/data';
import { emitHomeEvent, toPrefill } from '@/lib/events';

const ICONS: Record<IconName, LucideIcon> = {
  home: Home,
  'building-2': Building2,
  warehouse: Warehouse,
  'globe-2': Globe2,
  package: Package,
  sparkles: Sparkles,
  'spray-can': SprayCan,
  'layout-grid': LayoutGrid,
  'arrow-up-from-line': ArrowUpFromLine,
};

function StepHeading({ n, title, hint }: { n: number; title: string; hint?: string }) {
  return (
    <div className="mb-4 flex items-center gap-3">
      <span className="grid h-7 w-7 place-items-center rounded-full bg-ink text-xs font-bold text-white">{n}</span>
      <h3 className="font-semibold">{title}</h3>
      {hint && <span className="text-xs text-ink/65">{hint}</span>}
    </div>
  );
}

/* ===== 5. AI SMART ESTIMATOR ===== */
export default function Estimator({ aiEnabled = false }: { /** GEMINI_API_KEY 가 있을 때만 AI 입력칸 표시 (서버 페이지에서 넘김) */ aiEnabled?: boolean }) {
  const [svc, setSvc] = useState<ServiceId>(DEFAULT_SERVICE);
  const [size, setSize] = useState<SizeId>(DEFAULT_SIZE);
  const [opts, setOpts] = useState<ReadonlySet<OptionId>>(() => new Set());
  /** AI 반영 직전 선택 (되돌리기용) */
  const beforeAi = useRef<{ svc: ServiceId; size: SizeId; opts: ReadonlySet<OptionId> } | null>(null);
  /** 초기화할 때마다 올려 AI 입력칸을 새로 그린다 (입력 문장·결과·안내 모두 비움) */
  const [aiResetKey, setAiResetKey] = useState(0);

  const result = useMemo(() => calc({ svc, size, opts }), [svc, size, opts]);
  const t = ESTIMATOR;
  const isOffice = svc === 'office';

  /** 서비스 선택 — 보관이사는 창고 보관 옵션 자동 추천 (원본 selectService) */
  const selectService = (id: ServiceId) => {
    setSvc(id);
    if (id === 'storage') setOpts((prev) => (prev.has('store') ? prev : new Set(prev).add('store')));
  };

  const toggleOption = (id: OptionId, checked: boolean) => {
    setOpts((prev) => {
      const next = new Set(prev);
      if (checked) next.add(id);
      else next.delete(id);
      return next;
    });
  };

  /** 초기화 — 선택(서비스·평형·옵션)과 AI 입력칸·되돌리기 기억까지 모두 처음 상태로 */
  const reset = () => {
    setSvc(DEFAULT_SERVICE);
    setSize(DEFAULT_SIZE);
    setOpts(new Set());
    beforeAi.current = null;
    setAiResetKey((k) => k + 1);
  };

  // GNB 해외이사 프리셋 · 서비스 모달 CTA
  useHomeEvent('estimator-preset', selectService);

  // 서브페이지에서 온 프리셋 (/?preset=overseas#estimator) — 첫 렌더 이후에만 URL 을 읽는다
  useEffect(() => {
    const preset = new URLSearchParams(window.location.search).get('preset');
    if (isServiceId(preset)) selectService(preset);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** AI 해석 결과 → 선택 반영 (알 수 없는 항목은 지금 선택 유지, 옵션은 AI 판단으로 교체) */
  const applyAi = (r: ParsedEstimate) => {
    beforeAi.current ??= { svc, size, opts };
    const nextSvc = r.service ?? svc;
    const nextOpts = new Set<OptionId>(r.options);
    if (nextSvc === 'storage') nextOpts.add('store');
    setSvc(nextSvc);
    if (r.size !== null) setSize(r.size);
    setOpts(nextOpts);
  };

  const undoAi = () => {
    const prev = beforeAi.current;
    if (!prev) return;
    setSvc(prev.svc);
    setSize(prev.size);
    setOpts(prev.opts);
    beforeAi.current = null;
  };

  const applyToForm = () => emitHomeEvent('apply-estimate', toPrefill(result, { svc, size, opts: [...opts] }));

  return (
    <section id="estimator" className="hanji-texture relative">
      <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
        <Reveal className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionTitle
            label={t.label}
            labelIcon={<Cpu className="h-4 w-4" aria-hidden="true" />}
            title={t.title}
            description={t.description}
            descriptionClassName="mt-3 text-[15px] text-ink-700/80"
          />
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 self-start rounded-full border border-ink/15 bg-white px-4 py-2 text-sm font-medium text-ink-700 transition hover:border-bronze hover:text-bronze md:self-auto"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" /> {t.reset}
          </button>
        </Reveal>

        {aiEnabled && (
          <Reveal>
            <EstimatorAiBox key={aiResetKey} onApply={applyAi} onUndo={undoAi} />
          </Reveal>
        )}

        <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
          {/* Inputs */}
          <Reveal className="space-y-6 rounded-3xl border border-ink/10 bg-white p-6 shadow-soft sm:p-8">
            {/* Step 1 */}
            <div>
              <StepHeading n={1} title={t.steps.service} />
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3" role="group" aria-label={t.steps.service}>
                {SERVICES.map((s) => {
                  const Icon = ICONS[s.icon];
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => selectService(s.id)}
                      aria-pressed={svc === s.id}
                      className="chip flex items-center gap-3 rounded-2xl border border-ink/10 bg-hanji px-4 py-3.5 text-left hover:border-ink/30"
                    >
                      <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                      <span>
                        <span className="block text-[14px] font-semibold">{s.label}</span>
                        <span className="chip-sub block text-[11px] text-ink/65">{s.sub}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
            <hr className="border-ink/5" />
            {/* Step 2 */}
            <div>
              <StepHeading n={2} title={t.steps.size} hint={isOffice ? t.officeSizeHint : undefined} />
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4" role="group" aria-label="평형">
                {SIZES.map((z) => (
                  <button
                    key={z.id}
                    type="button"
                    onClick={() => setSize(z.id)}
                    aria-pressed={size === z.id}
                    className="chip rounded-2xl border border-ink/10 bg-hanji px-3 py-3.5 text-center hover:border-ink/30"
                  >
                    <span className="block text-[14px] font-semibold">{z.label}</span>
                    <span className="chip-sub block text-[11px] text-ink/65">{isOffice ? z.office : z.sub}</span>
                  </button>
                ))}
              </div>
            </div>
            <hr className="border-ink/5" />
            {/* Step 3 */}
            <div>
              <StepHeading n={3} title={t.steps.options} hint={t.multiHint} />
              <div className="grid gap-2.5 sm:grid-cols-2">
                {OPTIONS.map((o) => {
                  const Icon = ICONS[o.icon];
                  return (
                    <label key={o.id} className="opt cursor-pointer">
                      <input
                        type="checkbox"
                        className="sr-only"
                        value={o.id}
                        checked={opts.has(o.id)}
                        onChange={(e) => toggleOption(o.id, e.target.checked)}
                      />
                      <span className="opt-box flex items-center gap-3 rounded-2xl border border-ink/10 bg-hanji px-4 py-3.5 transition hover:border-ink/30">
                        <span className="opt-check grid h-5 w-5 shrink-0 place-items-center rounded-md border-2 border-ink/20 text-transparent transition">
                          <Check className="h-3 w-3" aria-hidden="true" />
                        </span>
                        <span className="flex-1">
                          <span className="block text-[14px] font-semibold">{o.label}</span>
                          <span className="block text-[11px] text-ink/65">{o.sub}</span>
                        </span>
                        <Icon className="h-4 w-4 text-ink/30" aria-hidden="true" />
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* Result Panel */}
          <Reveal as="aside" delay={0.1} className="lg:sticky lg:top-24 lg:self-start" aria-label="견적 결과">
            <div className="relative overflow-hidden rounded-3xl bg-ink p-6 text-white shadow-2xl sm:p-8">
              <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-bronze/30 blur-3xl" />
              <div className="relative" aria-live="polite">
                <div className="flex items-center justify-between">
                  <p className="flex items-center gap-2 text-[12px] font-semibold tracking-[0.18em] text-bronze-light">
                    <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-bronze-light text-bronze-light" /> {t.result.live}
                  </p>
                  <span className="rounded-full border border-bronze-light/40 px-2.5 py-0.5 text-[11px] font-semibold text-bronze-light">{result.tier}</span>
                </div>

                <p className="mt-6 text-[12px] text-white/50">{t.result.package}</p>
                {/* key 변경 → 다시 마운트되며 .flash 애니메이션 재생 (원본 flash()) */}
                <p key={result.pkg} className="flash mt-1 font-serif text-2xl font-bold leading-snug">
                  {result.pkg}
                </p>

                <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                  <p className="text-[12px] text-white/50">
                    {t.result.price} <span className="text-white/55">{t.result.vat}</span>
                  </p>
                  <p className="mt-1 font-serif text-[28px] font-bold leading-tight sm:text-3xl sm:leading-9">
                    <span key={result.priceText} className="flash gold-text">
                      {result.priceText}
                    </span>
                    <span className="ml-1 text-base text-white/60">원</span>
                  </p>
                  <p className="mt-2 text-[12px] font-medium text-bronze-light">{t.result.estimateNote}</p>
                  <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-bronze to-bronze-light transition-all duration-500"
                      style={{ width: `${result.barPercent}%` }}
                    />
                  </div>
                </div>

                <dl className="mt-5 grid grid-cols-2 gap-3">
                  <div className="col-span-2 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                    <dt className="flex items-center gap-1.5 text-[12px] text-white/50">
                      <Users className="h-3.5 w-3.5" aria-hidden="true" /> {t.result.crew}
                    </dt>
                    <dd key={result.crew.join()} className="flash mt-1 text-[15px] font-semibold">
                      {result.crew.join(' + ')}
                    </dd>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                    <dt className="flex items-center gap-1.5 text-[12px] text-white/50">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" /> {t.result.time}
                    </dt>
                    <dd key={result.timeText} className="flash mt-1 text-[15px] font-semibold">
                      {result.timeText}
                    </dd>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                    <dt className="flex items-center gap-1.5 text-[12px] text-white/50">
                      <Truck className="h-3.5 w-3.5" aria-hidden="true" /> {t.result.truck}
                    </dt>
                    <dd key={result.truck} className="flash mt-1 text-[15px] font-semibold">
                      {result.truck}
                    </dd>
                  </div>
                </dl>

                <ul className="mt-5 space-y-2 text-[13px] text-white/70">
                  {result.includes.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-bronze-light" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>

                <button type="button" onClick={applyToForm} className={buttonClass('primary', { block: true, className: 'mt-7 py-4 text-[15px]' })}>
                  {t.result.apply} <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
