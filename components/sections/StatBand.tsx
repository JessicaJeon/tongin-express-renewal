import CountUp from '@/components/ui/CountUp';
import Reveal from '@/components/ui/Reveal';
import Section, { type SectionBaseProps } from './Section';

export type StatItem = {
  value: number;
  /** 숫자 뒤 단위 (예: +, 년, 개) */
  unit?: string;
  label: string;
  desc?: string;
  /** false 면 카운트업·천 단위 쉼표 없이 그대로 표시 (연도 등. 예: 1987) */
  count?: boolean;
};

export type StatBandProps = SectionBaseProps & { stats: readonly StatItem[] };

/** 큰 숫자 지표 띠 — 기본 다크(hero-bg). 확인된 수치만 넣는다 (CLAUDE.md 3장) */
export default function StatBand({ stats, tone = 'dark', ...heading }: StatBandProps) {
  const dark = tone === 'dark';
  return (
    <Section tone={tone} {...heading}>
      <dl className={`grid grid-cols-2 gap-px overflow-hidden rounded-3xl lg:grid-cols-4 ${dark ? 'bg-white/10' : 'bg-ink/10'}`}>
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.06} className={`flex flex-col p-6 sm:p-8 ${dark ? 'bg-ink-900/60' : 'bg-white'}`}>
            <dt className="order-2 mt-2 text-xs font-bold tracking-[0.2em] text-bronze-light">{s.label}</dt>
            <dd className="order-1 font-serif text-4xl font-bold sm:text-5xl">
              {s.count === false ? <span>{s.value}</span> : <CountUp to={s.value} />}
              {s.unit && <span className={`ml-1 text-2xl sm:text-3xl ${dark ? 'text-bronze-light' : 'text-bronze'}`}>{s.unit}</span>}
            </dd>
            {s.desc && <dd className={`order-3 mt-3 text-[13.5px] leading-relaxed ${dark ? 'text-white/60' : 'text-ink-700/80'}`}>{s.desc}</dd>}
          </Reveal>
        ))}
      </dl>
    </Section>
  );
}
