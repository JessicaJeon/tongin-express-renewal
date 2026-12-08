import Reveal from '@/components/ui/Reveal';
import Section, { type SectionBaseProps } from './Section';

export type TimelineItem = { year: string; events: readonly string[] };

export type TimelineProps = SectionBaseProps & { items: readonly TimelineItem[] };

/** 연혁 — 세로선 + 명조 연도 */
export default function Timeline({ items, tone = 'white', ...heading }: TimelineProps) {
  return (
    <Section tone={tone} {...heading}>
      <ol className="relative mx-auto max-w-4xl border-l border-ink/15 pl-6 sm:pl-0 sm:border-l-0">
        {/* 데스크톱 가운데 세로선 */}
        <span className="absolute inset-y-0 left-[9.5rem] hidden w-px bg-ink/15 sm:block" aria-hidden="true" />
        {items.map((item, i) => (
          <Reveal as="li" key={item.year} delay={(i % 3) * 0.06} className="relative pb-10 last:pb-0 sm:grid sm:grid-cols-[9.5rem_1fr] sm:gap-10">
            <span
              className="absolute -left-[1.85rem] top-2 h-3 w-3 rounded-full border-2 border-bronze bg-hanji sm:left-[calc(9.5rem-6px)]"
              aria-hidden="true"
            />
            <p className="font-serif text-2xl font-bold text-ink sm:pr-6 sm:text-right sm:text-3xl">{item.year}</p>
            <ul className="mt-2 space-y-1.5 text-[15px] leading-relaxed text-ink-700 sm:mt-1.5">
              {item.events.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
