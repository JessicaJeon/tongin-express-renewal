import { Check, Minus } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import Section, { type SectionBaseProps } from './Section';

export type PackageTier = { name: string; sub?: string; highlight?: boolean };
/** true: 포함 / false: 미포함 / 문자열: 값 그대로 (예: "50%", "2개") */
export type PackageValue = boolean | string;
export type PackageRow = { label: string; values: readonly PackageValue[] };

export type PackageTableProps = SectionBaseProps & {
  tiers: readonly PackageTier[];
  rows: readonly PackageRow[];
  /** 표 아래 주석 */
  note?: string;
};

function Cell({ value }: { value: PackageValue }) {
  if (value === true)
    return (
      <>
        <Check className="mx-auto h-5 w-5 text-bronze" aria-hidden="true" />
        <span className="sr-only">포함</span>
      </>
    );
  if (value === false)
    return (
      <>
        <Minus className="mx-auto h-4 w-4 text-ink/25" aria-hidden="true" />
        <span className="sr-only">미포함</span>
      </>
    );
  return <span className="font-semibold">{value}</span>;
}

/** 등급 비교표 — 항목별 포함 여부. 모바일은 표만 가로 스크롤 */
export default function PackageTable({ tiers, rows, note, tone = 'white', ...heading }: PackageTableProps) {
  return (
    <Section tone={tone} {...heading}>
      <Reveal>
        <div className="relative overflow-x-auto rounded-3xl border border-ink/10 bg-white" role="region" aria-label={`${heading.title ?? '패키지'} 비교표`} tabIndex={0}>
          <table className="w-full min-w-[640px] border-collapse text-[14px]">
            <caption className="sr-only">{heading.title ?? '패키지 비교'}</caption>
            <thead>
              <tr>
                <th scope="col" className="w-[34%] bg-hanji-deep px-5 py-5 text-left text-[13px] font-semibold text-ink-700">
                  항목
                </th>
                {tiers.map((t) => (
                  <th
                    key={t.name}
                    scope="col"
                    className={`px-4 py-5 text-center align-bottom ${t.highlight ? 'bg-ink text-white' : 'bg-hanji-deep'}`}
                  >
                    <span className="block font-serif text-lg font-bold">{t.name}</span>
                    {t.sub && <span className={`mt-1 block text-[12px] font-medium ${t.highlight ? 'text-bronze-light' : 'text-ink-700/80'}`}>{t.sub}</span>}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.label} className="border-t border-ink/10">
                  <th scope="row" className="px-5 py-4 text-left font-medium text-ink-700">
                    {r.label}
                  </th>
                  {r.values.map((v, i) => (
                    <td key={i} className={`px-4 py-4 text-center ${tiers[i]?.highlight ? 'bg-bronze-pale/40' : ''}`}>
                      <Cell value={v} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {note && <p className="mt-4 whitespace-pre-line text-[13px] leading-relaxed text-ink-700/80">{note}</p>}
      </Reveal>
    </Section>
  );
}
