import { ArrowUpRight } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import SectionTitle from '@/components/ui/SectionTitle';
import { SERVICE_CARDS, SERVICES_SECTION } from '@/content/home';
import ServiceDetailButton from './ServiceDetailButton';
import ServiceModal from './ServiceModal';

/* ===== 4. OUR SERVICES (壹 · 貳 · 參 · 肆) ===== */
export default function Services() {
  return (
    <section id="services" className="bg-white">
      <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
        <Reveal className="mb-14">
          <SectionTitle
            align="center"
            label={SERVICES_SECTION.label}
            title={
              <>
                {SERVICES_SECTION.titleLines[0]}
                <br className="sm:hidden" /> {SERVICES_SECTION.titleLines[1]}
              </>
            }
            description={SERVICES_SECTION.description}
            descriptionClassName="mx-auto mt-4 max-w-xl text-[15px] text-ink-700/75"
          />
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICE_CARDS.map((card, i) => {
            const Icon = card.icon;
            const dark = card.dark;
            return (
              <Reveal
                as="article"
                key={card.modal}
                delay={i * 0.06}
                className={
                  dark
                    ? 'group relative flex flex-col overflow-hidden rounded-3xl border border-ink bg-ink p-7 text-white transition duration-300 hover:-translate-y-1.5 hover:shadow-soft'
                    : 'group relative flex flex-col overflow-hidden rounded-3xl border border-ink/10 bg-hanji p-7 transition duration-300 hover:-translate-y-1.5 hover:border-bronze/40 hover:shadow-soft'
                }
              >
                <div className="flex items-start justify-between">
                  <span className={dark ? 'seal !border-bronze-light !text-bronze-light' : 'seal'}>{card.seal}</span>
                  <Icon
                    className={dark ? 'h-7 w-7 text-white/25 transition group-hover:text-bronze-light' : 'h-7 w-7 text-ink/25 transition group-hover:text-bronze'}
                    aria-hidden="true"
                  />
                </div>
                <p className={`mt-8 text-[11px] font-semibold tracking-[0.2em] ${dark ? 'text-bronze-light' : 'text-bronze'}`}>{card.eng}</p>
                <h3 className="mt-1.5 font-serif text-2xl font-bold">{card.title}</h3>
                <p className={`mt-3 flex-1 text-[14px] leading-relaxed ${dark ? 'text-white/70' : 'text-ink-700/80'}`}>{card.desc}</p>
                <ServiceDetailButton
                  modal={card.modal}
                  className={
                    dark
                      ? 'mt-7 inline-flex items-center gap-1.5 self-start border-b border-white/30 pb-0.5 text-[13px] font-semibold tracking-wide transition group-hover:border-bronze-light group-hover:text-bronze-light'
                      : 'mt-7 inline-flex items-center gap-1.5 self-start border-b border-ink/30 pb-0.5 text-[13px] font-semibold tracking-wide transition group-hover:border-bronze group-hover:text-bronze'
                  }
                >
                  view detail <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="sr-only">: {card.title} 상세 보기</span>
                </ServiceDetailButton>
              </Reveal>
            );
          })}
        </div>
      </div>
      <ServiceModal />
    </section>
  );
}
