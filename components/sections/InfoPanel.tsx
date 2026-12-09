import type { LucideIcon } from 'lucide-react';
import { ArrowUpRight } from 'lucide-react';
import Button from '@/components/ui/Button';
import Reveal from '@/components/ui/Reveal';
import Section, { type SectionBaseProps } from './Section';
import PhoneLink from '@/components/ui/PhoneLink';
import { phoneFromHref } from '@/lib/company';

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
              // dl 안에는 dt·dd 만 — 아이콘은 dt 안에 넣고 왼쪽에 고정
              <div key={r.label} className="relative min-h-11 min-w-0 pl-15">
                <dt className="text-[12px] font-semibold tracking-[0.15em] text-ink-700/80">
                  <span className="absolute left-0 top-0 grid h-11 w-11 place-items-center rounded-2xl bg-bronze-pale text-bronze" aria-hidden="true">
                    <Icon className="h-5 w-5" />
                  </span>
                  {r.label}
                </dt>
                <dd className="mt-1 break-keep text-[15.5px] font-semibold">
                  {r.href?.startsWith('tel:') ? (
                    <PhoneLink phone={phoneFromHref(r.href)} className="transition hover:text-bronze">
                      {r.value}
                    </PhoneLink>
                  ) : r.href ? (
                    <a href={r.href} className="transition hover:text-bronze">
                      {r.value}
                    </a>
                  ) : (
                    r.value
                  )}
                </dd>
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
