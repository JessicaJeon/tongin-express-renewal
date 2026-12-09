import Reveal from '@/components/ui/Reveal';

export type BrandColor = {
  /** PRIMARY / SUB / ANCHOR 등 */
  role: string;
  name: string;
  pantone: string;
  hex: string;
  /** 뜻 (예: 열정 · 신뢰) */
  meaning: string;
  /** 밝은 색이면 true → 견본 위 글자를 어둡게 */
  light?: boolean;
};

/** 브랜드 컬러 견본 — CI 소개용 (사이트 UI 색상 토큰과는 별개) */
export default function ColorPalette({ colors }: { colors: readonly BrandColor[] }) {
  return (
    <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {colors.map((c, i) => (
        <Reveal as="li" key={c.hex} delay={i * 0.06} className="overflow-hidden rounded-3xl border border-ink/10 bg-white">
          <div className={`flex aspect-[4/3] flex-col justify-between p-5 ${c.light ? 'text-ink' : 'text-white'}`} style={{ backgroundColor: c.hex }}>
            <span className="text-[11px] font-semibold tracking-[0.2em] opacity-80">{c.role}</span>
            <span className="font-mono text-[13px] font-semibold">{c.hex}</span>
          </div>
          <div className="p-5">
            <p className="font-serif text-lg font-bold">{c.name}</p>
            <p className="mt-1 text-[12.5px] font-semibold tracking-wide text-ink-700/80">{c.pantone}</p>
            <p className="mt-3 text-[13.5px] text-ink-700">{c.meaning}</p>
          </div>
        </Reveal>
      ))}
    </ul>
  );
}
