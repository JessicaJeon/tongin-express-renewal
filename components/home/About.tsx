import CountUp from '@/components/ui/CountUp';
import Reveal from '@/components/ui/Reveal';
import SectionTitle from '@/components/ui/SectionTitle';
import { ABOUT, STATS } from '@/content/home';

/* ===== 3. BY THE NUMBERS ===== */
export default function About() {
  return (
    <section id="about" className="hanji-texture border-b border-ink/5">
      <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
        <Reveal className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionTitle
            label={ABOUT.label}
            title={
              <>
                {ABOUT.titleLines[0]}
                <br className="sm:hidden" /> {ABOUT.titleLines[1]}
              </>
            }
          />
          <p className="max-w-md text-[15px] leading-relaxed text-ink-700/80">{ABOUT.description}</p>
        </Reveal>

        <div className="grid grid-cols-2 border-l border-t border-ink/10 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal
              key={s.caption}
              delay={i * 0.08}
              className="group border-b border-r border-ink/10 bg-white/60 p-6 transition hover:bg-white sm:p-8"
            >
              <p className="text-[11px] font-semibold tracking-widest text-ink/65">
                {String(i + 1).padStart(2, '0')} / {String(STATS.length).padStart(2, '0')}
              </p>
              <p className="mt-6 font-serif text-4xl font-bold sm:text-5xl">
                <CountUp to={s.to} />
                {s.unitAccent ? (
                  <span className="text-bronze">{s.unit}</span>
                ) : (
                  <span className="ml-1 text-2xl sm:text-3xl">{s.unit}</span>
                )}
              </p>
              <p className="mt-1 text-xs font-bold tracking-[0.2em] text-bronze">{s.caption}</p>
              <p className="mt-4 text-[13.5px] leading-relaxed text-ink-700/80">
                {s.lines[0]}
                <br />
                {s.lines[1]}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
