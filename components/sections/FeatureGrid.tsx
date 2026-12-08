import type { LucideIcon } from 'lucide-react';
import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import Reveal from '@/components/ui/Reveal';
import Section, { type SectionBaseProps } from './Section';

export type FeatureItem = {
  icon: LucideIcon;
  title: string;
  desc: string;
  /** 영문 소제목 (선택) */
  eng?: string;
  /** 카드 하단 링크 (선택) */
  link?: { label: string; href: string; external?: boolean };
  /** TabNav 앵커 대상 id (선택) */
  id?: string;
};

export type FeatureGridProps = SectionBaseProps & {
  items: readonly FeatureItem[];
  /** 데스크톱 열 수 (기본 3) */
  columns?: 2 | 3 | 4;
};

const COLS = { 2: 'lg:grid-cols-2', 3: 'lg:grid-cols-3', 4: 'lg:grid-cols-4' } as const;

/** 아이콘 카드 3~6개 */
export default function FeatureGrid({ items, columns = 3, tone = 'white', ...heading }: FeatureGridProps) {
  const dark = tone === 'dark';
  const cardBg = tone === 'white' ? 'bg-hanji' : dark ? 'glass' : 'bg-white';
  return (
    <Section tone={tone} {...heading}>
      <div className={`grid gap-5 sm:grid-cols-2 ${COLS[columns]}`}>
        {items.map((item, i) => {
          const Icon = item.icon;
          return (
            <Reveal
              as="article"
              key={item.title}
              id={item.id}
              delay={(i % 4) * 0.06}
              className={`group flex flex-col rounded-3xl border p-7 transition duration-300 hover:-translate-y-1 ${
                dark ? 'border-white/10' : 'border-ink/10 hover:border-bronze/40 hover:shadow-soft'
              } ${cardBg} ${item.id ? 'scroll-mt-36' : ''}`}
            >
              <span
                className={`grid h-12 w-12 place-items-center rounded-2xl ${dark ? 'bg-white/10 text-bronze-light' : 'bg-bronze-pale text-bronze'}`}
              >
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              {item.eng && (
                <p className={`mt-6 text-[11px] font-semibold tracking-[0.2em] ${dark ? 'text-bronze-light' : 'text-bronze'}`}>{item.eng}</p>
              )}
              <h3 className={`font-serif text-xl font-bold leading-snug ${item.eng ? 'mt-1.5' : 'mt-6'}`}>{item.title}</h3>
              <p className={`mt-3 flex-1 text-[14px] leading-relaxed ${dark ? 'text-white/70' : 'text-ink-700/80'}`}>{item.desc}</p>
              {item.link && (
                <Link
                  href={item.link.href}
                  {...(item.link.external ? { target: '_blank', rel: 'noopener' } : {})}
                  className={`mt-6 inline-flex items-center gap-1.5 self-start border-b pb-0.5 text-[13px] font-semibold tracking-wide transition ${
                    dark ? 'border-white/30 hover:border-bronze-light hover:text-bronze-light' : 'border-ink/30 hover:border-bronze hover:text-bronze'
                  }`}
                >
                  {item.link.label} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  {item.link.external && <span className="sr-only">(새 창)</span>}
                </Link>
              )}
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
