import Reveal from '@/components/ui/Reveal';
import SectionTitle from '@/components/ui/SectionTitle';
import { PROCESS } from '@/content/home';
import RegionExplorer from './RegionExplorer';

/* ===== 6. HOW IT WORKS & NETWORK ===== */
export default function Network() {
  const last = PROCESS.steps.length - 1;
  return (
    <section id="network" className="bg-white">
      <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
        {/* Process */}
        <Reveal className="mb-12">
          <SectionTitle align="center" label={PROCESS.label} title={PROCESS.title} />
        </Reveal>

        {/* 원본은 <ol> 안에 연결선 <div>가 있어 HTML 규칙 위반 → 바깥 래퍼로 이동 (화면 동일) */}
        <div className="relative">
          <div className="pointer-events-none absolute left-[12%] right-[12%] top-[46px] hidden h-px bg-gradient-to-r from-bronze/0 via-bronze/40 to-bronze/0 md:block" aria-hidden="true" />
        <ol className="grid gap-5 md:grid-cols-4">
          {PROCESS.steps.map((s, i) => {
            const dark = i === last;
            return (
              <Reveal
                as="li"
                key={s.step}
                delay={i * 0.08}
                className={
                  dark
                    ? 'relative rounded-3xl border border-bronze bg-ink p-6 text-center text-white'
                    : 'relative rounded-3xl border border-ink/10 bg-hanji p-6 text-center'
                }
              >
                <span
                  className={
                    dark
                      ? 'relative z-10 mx-auto grid h-14 w-14 place-items-center rounded-full border border-bronze-light bg-ink font-serif text-xl font-bold text-bronze-light'
                      : 'relative z-10 mx-auto grid h-14 w-14 place-items-center rounded-full border border-bronze bg-white font-serif text-xl font-bold text-bronze'
                  }
                >
                  {s.seal}
                </span>
                <p className={`mt-5 text-[11px] font-semibold tracking-widest ${dark ? 'text-white/40' : 'text-ink/40'}`}>{s.step}</p>
                <h3 className="mt-1 font-semibold">{s.title}</h3>
                <p className={`mt-2 text-[13px] leading-relaxed ${dark ? 'text-white/65' : 'text-ink-700/70'}`}>{s.desc}</p>
              </Reveal>
            );
          })}
        </ol>
        </div>

        {/* Network */}
        <RegionExplorer />
      </div>
    </section>
  );
}
