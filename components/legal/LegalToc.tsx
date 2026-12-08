import type { LegalHeading } from '@/lib/legal';

/** 조항 목차 (앵커 링크) — 01·02·03 구분 > 제n장 > 제n조 */
export default function LegalToc({ toc }: { toc: LegalHeading[] }) {
  return (
    <ol className="space-y-1 text-[13.5px]">
      {toc.map((h) => (
        <li key={h.id} className={h.level === 2 ? 'pt-3 first:pt-0' : h.level === 3 ? 'pt-2' : ''}>
          <a
            href={`#${h.id}`}
            className={`block rounded-md px-2 py-1 transition hover:bg-hanji hover:text-bronze ${
              h.level === 2
                ? 'font-semibold text-ink'
                : h.level === 3
                  ? 'text-[12.5px] font-semibold tracking-wide text-bronze'
                  : 'pl-4 text-ink-700'
            }`}
          >
            {h.text}
          </a>
        </li>
      ))}
    </ol>
  );
}
