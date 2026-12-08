import Reveal from '@/components/ui/Reveal';
import Section, { type SectionBaseProps } from './Section';

export type ProcessStep = {
  title: string;
  desc: string;
  /** 오른쪽 위 보조 표기 (기본: STEP 01). 예: "1924 ~" */
  meta?: string;
};

export type ProcessStepsProps = SectionBaseProps & {
  steps: readonly ProcessStep[];
  /** hanja: 壹貳參肆… 낙관 / number: STEP 01 */
  numbering?: 'hanja' | 'number';
};

const HANJA = ['壹', '貳', '參', '肆', '伍', '陸', '柒', '捌', '玖', '拾'];

/** 진행 단계 — 4단계 기준 가로 배치, 모바일은 세로 */
export default function ProcessSteps({ steps, numbering = 'hanja', tone = 'hanji', ...heading }: ProcessStepsProps) {
  const dark = tone === 'dark';
  const cols = steps.length >= 4 ? 'lg:grid-cols-4' : steps.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2';
  return (
    <Section tone={tone} {...heading}>
      <ol className={`grid gap-5 sm:grid-cols-2 ${cols}`}>
        {steps.map((s, i) => (
          <Reveal
            as="li"
            key={s.title}
            delay={(i % 4) * 0.06}
            className={`relative rounded-3xl border p-7 ${dark ? 'glass border-white/10' : 'border-ink/10 bg-white'}`}
          >
            <div className="flex items-center justify-between">
              {numbering === 'hanja' ? (
                <span className={dark ? 'seal !border-bronze-light !text-bronze-light' : 'seal'} aria-hidden="true">
                  {HANJA[i] ?? i + 1}
                </span>
              ) : (
                <span className={`font-serif text-4xl font-bold ${dark ? 'text-bronze-light' : 'text-bronze'}`} aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
              )}
              <span className={`text-[11px] font-semibold tracking-[0.2em] ${dark ? 'text-white/40' : 'text-ink/35'}`}>
                {s.meta ?? `STEP ${String(i + 1).padStart(2, '0')}`}
              </span>
            </div>
            <h3 className="mt-6 font-serif text-xl font-bold leading-snug">{s.title}</h3>
            <p className={`mt-3 text-[14px] leading-relaxed ${dark ? 'text-white/70' : 'text-ink-700/80'}`}>{s.desc}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
