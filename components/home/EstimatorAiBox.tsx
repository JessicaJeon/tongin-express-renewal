'use client';

import { useState, type FormEvent } from 'react';
import { ArrowDownRight, Loader2, RotateCcw, ShieldCheck, Sparkles } from 'lucide-react';
import { AI_ESTIMATOR_UI as T, AI_FALLBACK } from '@/content/ai/estimator';
import { maskPii } from '@/lib/ai/pii';
import { AI_INPUT_MAX, AI_INPUT_MIN, type ParsedEstimate } from '@/lib/estimate/ai-parse';
import { OPTIONS, SERVICES, SIZES } from '@/lib/estimate/data';

type Props = {
  /** AI 결과를 견적기 선택에 반영 */
  onApply: (r: ParsedEstimate) => void;
  /** AI 반영 전 선택으로 되돌리기 */
  onUndo: () => void;
};

type ApiResponse =
  | { ok: true; result: ParsedEstimate; masked: { phone: boolean; address: boolean } }
  | { ok: false; error: string; message: string };

/**
 * 6-A 짐 상황 자유 입력 → AI 가 견적기 선택을 채운다.
 * 연락처·주소는 브라우저에서 먼저 가린 뒤 보낸다 (서버에서도 한 번 더 가림).
 */
export default function EstimatorAiBox({ onApply, onUndo }: Props) {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [pii, setPii] = useState(false);
  const [result, setResult] = useState<ParsedEstimate | null>(null);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (loading) return;
    const trimmed = text.trim();
    if (trimmed.length < AI_INPUT_MIN) {
      setError(T.tooShort);
      return;
    }
    const masked = maskPii(trimmed);
    setPii(masked.phone || masked.address);
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/estimate/parse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: masked.text }),
      });
      const data = (await res.json().catch(() => null)) as ApiResponse | null;
      if (data?.ok) {
        if (data.masked.phone || data.masked.address) setPii(true);
        setResult(data.result);
        onApply(data.result);
      } else {
        setError(data?.message ?? AI_FALLBACK.default);
      }
    } catch {
      setError(AI_FALLBACK.default);
    } finally {
      setLoading(false);
    }
  };

  const undo = () => {
    onUndo();
    setResult(null);
  };

  const svcLabel = result?.service ? SERVICES.find((s) => s.id === result.service)?.label : null;
  const sizeInfo = result?.size != null ? SIZES[result.size] : null;
  const sizeLabel = sizeInfo ? (result?.service === 'office' ? `${sizeInfo.label}(${sizeInfo.office})` : sizeInfo.label) : null;
  const optLabels = result ? OPTIONS.filter((o) => result.options.includes(o.id)).map((o) => o.label) : [];

  return (
    <div className="mb-6 rounded-3xl border border-bronze/25 bg-white p-5 shadow-soft sm:p-7">
      <form onSubmit={submit} noValidate>
        <label htmlFor="ai-estimate-text" className="flex items-center gap-2 text-[15px] font-semibold">
          <Sparkles className="h-4 w-4 text-bronze" aria-hidden="true" />
          {T.label}
        </label>
        <p id="ai-estimate-hint" className="mt-1 text-[13px] text-ink-700/70">
          {T.hint}
        </p>
        <textarea
          id="ai-estimate-text"
          rows={3}
          maxLength={AI_INPUT_MAX}
          value={text}
          onChange={(e) => setText(e.target.value)}
          aria-describedby={`ai-estimate-hint${error ? ' ai-estimate-err' : ''}`}
          aria-invalid={error && !loading ? true : undefined}
          placeholder={T.placeholder}
          className="field mt-3 w-full resize-none rounded-xl border border-ink/15 bg-hanji px-3.5 py-3 text-[14px]"
        />
        <div className="mt-3 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-1.5 text-[12px] text-ink/50">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {T.privacy}
            <span className="ml-1 tabular-nums">{T.counter(text.length, AI_INPUT_MAX)}</span>
          </p>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-[14px] font-semibold text-white transition hover:bg-ink-800 disabled:cursor-wait disabled:opacity-70"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Sparkles className="h-4 w-4" aria-hidden="true" />}
            {loading ? T.loading : T.submit}
          </button>
        </div>
      </form>

      <div aria-live="polite">
        {error && (
          <p id="ai-estimate-err" role="alert" className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-[13px] leading-relaxed text-red-700">
            {error}
          </p>
        )}

        {pii && (
          <p className="mt-4 rounded-2xl border border-bronze/30 bg-bronze-pale/50 px-4 py-3 text-[13px] leading-relaxed text-ink-700">
            {T.piiNotice}{' '}
            <a href="#apply" className="inline-flex items-center gap-1 border-b border-ink/30 font-semibold hover:border-bronze hover:text-bronze">
              {T.piiLink} <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </p>
        )}

        {result && (
          <div className="flash mt-4 rounded-2xl border border-ink/10 bg-hanji p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[13px] font-semibold text-bronze-dark">{T.resultTitle}</p>
              <div className="flex items-center gap-2">
                <span className="rounded-full border border-ink/15 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-ink-700">
                  {T.confidence[result.confidence]}
                </span>
                <button
                  type="button"
                  onClick={undo}
                  className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[12px] font-semibold text-ink/60 transition hover:text-ink"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> {T.undo}
                </button>
              </div>
            </div>
            {result.summary && <p className="mt-2 text-[14px] leading-relaxed">{result.summary}</p>}
            <dl className="mt-3 grid gap-2 text-[13px] sm:grid-cols-3">
              {(
                [
                  [T.labels.service, svcLabel ?? T.labels.keep],
                  [T.labels.size, sizeLabel ?? T.labels.keep],
                  [T.labels.options, optLabels.length ? optLabels.join(', ') : T.labels.none],
                ] as const
              ).map(([k, v]) => (
                <div key={k} className="rounded-xl bg-white px-3 py-2">
                  <dt className="text-[11px] text-ink/45">{k}</dt>
                  <dd className="mt-0.5 font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
            {result.followUps.length > 0 && (
              <div className="mt-3">
                <p className="text-[12px] font-semibold text-ink/55">{T.followUpsTitle}</p>
                <ul className="mt-1 list-disc space-y-0.5 pl-5 text-[13px] text-ink-700/85">
                  {result.followUps.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
            )}
            <p className="mt-3 text-[12px] text-ink/50">{T.editNote}</p>
          </div>
        )}
      </div>
    </div>
  );
}
