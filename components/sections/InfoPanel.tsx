import type { LucideIcon } from 'lucide-react';
import { ArrowUpRight } from 'lucide-react';
import Button from '@/components/ui/Button';
import Reveal from '@/components/ui/Reveal';
import Section, { type SectionBaseProps } from './Section';

export type InfoRow = { icon: LucideIcon; label: string; value: string; href?: string };
export type InfoAction = { label: string; href: string; external?: boolean };

export type InfoPanelProps = SectionBaseProps & {
  rows: readonly InfoRow[];
  actions?: readonly InfoAction[];
};

/** 안내 패널 — 본사·지점 정보 같은 항목/값 목록 + 버튼 */
export default function InfoPanel({ rows, actions, tone = 'hanji', ...heading }: InfoPanelProps) {
  return (
    <Section tone={tone} {...heading}>
      <Reveal className="rounded-[28px] border border-ink/10 bg-white p-6 sm:p-10">
        <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {rows.map((r) => {
            const Icon = r.icon;
            return (
              <div key={r.label} className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-bronze-pale text-bronze">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <dt className="text-[12px] font-semibold tracking-[0.15em] text-ink-700/60">{r.label}</dt>
                  <dd className="mt-1 break-keep text-[15.5px] font-semibold">
                    {r.href ? (
                      <a href={r.href} className="transition hover:text-bronze">
                        {r.value}
                      </a>
                    ) : (
                      r.value
                    )}
                  </dd>
                </div>
              </div>
            );
          })}
        </dl>
        {actions && actions.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-3 border-t border-ink/10 pt-8">
            {actions.map((a, i) => (
              <Button key={a.href} href={a.href} external={a.external} variant={i === 0 ? 'dark' : 'outline'} className="px-6 py-3.5 text-[14px]">
                {a.label} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                {a.external && <span className="sr-only">(새 창)</span>}
              </Button>
            ))}
          </div>
        )}
      </Reveal>
    </Section>
  );
}
