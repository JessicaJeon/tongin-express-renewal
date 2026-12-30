import { ArrowDown, ArrowUpRight, Check, Flag, MapPin, ShieldCheck, Sparkles, Star } from 'lucide-react';
import Button from '@/components/ui/Button';
import Reveal from '@/components/ui/Reveal';
import { HERO, HERO_MOCK } from '@/content/home';
import { getCompliments } from '@/lib/content/board';

/* ===== 2. HERO (헤리티지 & 프리미엄) ===== */
export default async function Hero() {
  const m = HERO_MOCK;
  // 관제 목업 속 후기 카드 · 별점은 실제 칭찬합시다 후기에서 가져온다 (없으면 최신 후기)
  const reviews = await getCompliments();
  const review = reviews.find((c) => c.id === m.review.complimentId) ?? reviews[0];
  // 일반 링크(<a>)로 이동 — 새 페이지로 열어야 후기 위치 이동·강조가 확실하게 동작한다 (Link 는 화면 맨 위로 되돌림)
  const reviewHref = review ? `${m.review.href}#${review.id}` : m.review.href;
  return (
    <section className="hero-bg relative overflow-hidden pt-[76px] text-white">
      <div className="grid-lines pointer-events-none absolute inset-0" />
      {/* giant serif watermark */}
      <div className="pointer-events-none absolute -right-10 bottom-[-60px] select-none font-serif text-[220px] font-black leading-none text-white/[0.03] sm:text-[320px]" aria-hidden="true">
        {HERO.watermark}
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:px-8 lg:pb-28 lg:pt-20">
        {/* Copy */}
        <Reveal>
          <p className="mb-6 flex items-center gap-3 text-[11px] font-semibold tracking-[0.22em] text-bronze-light sm:text-xs">
            <span className="h-px w-8 bg-bronze-light" /> {HERO.eyebrow} <span className="hidden text-white/50 sm:inline">{HERO.eyebrowSub}</span>
          </p>
          {/* sm:leading-none — 원본(Tailwind v3)은 sm:text-5xl 이 줄간격 1을 함께 적용. v4에서 같은 화면이 되도록 명시 */}
          <h1 className="font-serif text-[38px] font-bold leading-[1.22] tracking-tight sm:text-5xl sm:leading-none lg:text-[58px]">
            {HERO.titleLines.map((line) => (
              <span key={line}>
                {line}
                <br />
              </span>
            ))}
            <span className="gold-text">{HERO.titleAccent}</span>
          </h1>
          <p className="mt-7 max-w-xl text-[15.5px] leading-relaxed text-white/70 sm:text-lg sm:leading-7">
            {/* 모바일은 줄바꿈이 숨겨지므로 앞 문장과 띄어쓰기 필요 (원본과 동일) */}
            {HERO.sub.line1}{' '}
            <br className="hidden sm:block" />
            {HERO.sub.before}
            <strong className="font-semibold text-white">{HERO.sub.highlight}</strong>
            {HERO.sub.after}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href={HERO.primaryCta.href} className="px-7 py-4 text-[15px] hover:-translate-y-0.5">
              <Sparkles className="h-4 w-4" aria-hidden="true" /> {HERO.primaryCta.label}
            </Button>
            <Button href={HERO.secondaryCta.href} variant="outlineDark" className="px-7 py-4 text-[15px]">
              {HERO.secondaryCta.label} <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-[13px] text-white/55">
            {HERO.trust.map(({ icon: Icon, label }) => (
              <span key={label} className="flex items-center gap-2">
                <Icon className="h-4 w-4 text-bronze-light" aria-hidden="true" /> {label}
              </span>
            ))}
          </div>
        </Reveal>

        {/* Glassmorphism Mockup: Smart Moving Control & 1:1 Manager Care (시연용 예시 화면) */}
        <Reveal className="relative mx-auto w-full max-w-[540px]" delay={0.15}>
          <div className="absolute -inset-6 rounded-[36px] bg-bronze/20 blur-3xl" />

          <div className="glass-strong relative rounded-[28px] p-5 shadow-2xl sm:p-6">
            {/* top bar */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-bronze/90 font-serif text-sm font-bold">通</span>
                <div>
                  <p className="text-[13px] font-semibold">{m.title}</p>
                  <p className="text-[11px] text-white/50">{m.orderNo}</p>
                </div>
              </div>
              <span className="flex items-center gap-1.5 rounded-full bg-emerald-400/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-emerald-400 text-emerald-400" /> LIVE
              </span>
            </div>

            {/* grid */}
            <div className="mt-5 grid grid-cols-6 gap-3">
              {/* Review card — 실제 칭찬합시다 후기 */}
              <a
                href={reviewHref}
                title={m.review.linkHint}
                className="glass group col-span-6 flex items-center gap-4 rounded-2xl p-4 transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze-light sm:col-span-4"
              >
                <div className="relative shrink-0">
                  <div className="grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-bronze-light to-bronze-dark font-serif text-xl font-bold">
                    {review?.author.charAt(0)}
                  </div>
                  <span className="absolute -bottom-0.5 -right-0.5 grid h-5 w-5 place-items-center rounded-full border-2 border-ink bg-emerald-400">
                    <Check className="h-3 w-3 text-ink" aria-hidden="true" />
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-semibold tracking-wider text-bronze-light">{m.review.role}</p>
                  <p className="truncate text-[15px] font-semibold">{review?.title}</p>
                  {review && (
                    <p className="mt-0.5 text-[12px] text-white/60">
                      {review.author} {m.review.customerSuffix} · {m.review.dateLabel} {review.date.replaceAll('-', '.')}
                    </p>
                  )}
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-white/50 transition group-hover:text-white" aria-hidden="true" />
              </a>
              {/* Score — 같은 후기의 별점 */}
              <a
                href={reviewHref}
                title={m.review.linkHint}
                className="glass col-span-3 rounded-2xl p-4 transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze-light sm:col-span-2"
              >
                <p className="text-[11px] text-white/55">{m.score.label}</p>
                <p className="mt-1 font-serif text-2xl font-bold">
                  {review?.rating}
                  <span className="text-sm text-white/50">{m.score.max}</span>
                </p>
                <div className="mt-1 flex gap-0.5 text-bronze-light" aria-hidden="true">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star key={i} className={`h-3 w-3 ${review && i < review.rating ? 'fill-current' : 'opacity-30'}`} />
                  ))}
                </div>
              </a>
              {/* Crew (mobile) */}
              <div className="glass col-span-3 rounded-2xl p-4 sm:hidden">
                <p className="text-[11px] text-white/55">{m.crew.label}</p>
                <p className="mt-1 font-serif text-2xl font-bold">
                  {m.crew.value}
                  <span className="text-sm text-white/50">{m.crew.unit}</span>
                </p>
                <p className="text-[11px] text-white/55">{m.crew.detail}</p>
              </div>

              {/* Route / Timeline */}
              <div className="glass col-span-6 rounded-2xl p-4">
                <div className="flex items-center justify-between text-[12px]">
                  <span className="flex items-center gap-1.5 text-white/70">
                    <MapPin className="h-3.5 w-3.5 text-bronze-light" aria-hidden="true" /> {m.route.from}
                  </span>
                  <span className="text-white/55">{m.route.distance}</span>
                  <span className="flex items-center gap-1.5 text-white/70">
                    {m.route.to} <Flag className="h-3.5 w-3.5 text-bronze-light" aria-hidden="true" />
                  </span>
                </div>
                <svg viewBox="0 0 300 36" className="mt-2 h-9 w-full" aria-hidden="true">
                  <path d="M6 26 C 70 4, 120 34, 170 16 S 260 6, 294 20" fill="none" stroke="rgba(255,255,255,.18)" strokeWidth="2" />
                  <path className="route-path" d="M6 26 C 70 4, 120 34, 170 16" fill="none" stroke="#C49A5E" strokeWidth="2.5" strokeLinecap="round" />
                  <circle cx="6" cy="26" r="4" fill="#C49A5E" />
                  <circle cx="170" cy="16" r="6" fill="#fff" />
                  <circle cx="170" cy="16" r="3" fill="#9A6B32" />
                  <circle cx="294" cy="20" r="4" fill="rgba(255,255,255,.4)" />
                </svg>
                <div className="mt-3 grid grid-cols-4 gap-1.5 text-center text-[10.5px] sm:text-[11px]">
                  {m.progress.map((p) => (
                    <div key={p.label}>
                      <div className={`mb-1.5 h-1 rounded-full ${p.done ? 'bg-bronze-light' : 'bg-white/15'}`} />
                      <span className={p.done ? 'text-white/80' : 'text-white/55'}>{p.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Badges */}
              <div className="col-span-6 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {m.badges.map(({ icon: Icon, label }) => (
                  <div key={label} className="glass flex items-center gap-2 rounded-xl px-3 py-2.5 text-[12px]">
                    <Icon className="h-4 w-4 shrink-0 text-bronze-light" aria-hidden="true" /> {label}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* floating chips */}
          <div className="floaty glass absolute -left-4 top-24 hidden rounded-2xl px-4 py-3 text-[12px] shadow-xl lg:block">
            <p className="text-white/50">{m.floatCrew.label}</p>
            <p className="font-semibold">{m.floatCrew.value}</p>
          </div>
          <div className="floaty-2 glass absolute -bottom-5 -right-4 hidden items-center gap-2 rounded-2xl px-4 py-3 text-[12px] shadow-xl sm:flex">
            <ShieldCheck className="h-5 w-5 text-bronze-light" aria-hidden="true" />
            <div>
              <p className="text-white/50">{m.floatInsurance.label}</p>
              <p className="font-semibold">{m.floatInsurance.value}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
