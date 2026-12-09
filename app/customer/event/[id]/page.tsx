import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowUpRight, CalendarDays } from 'lucide-react';
import PageCta from '@/components/layout/PageCta';
import SubHero from '@/components/layout/SubHero';
import { formatDate, SampleBadge } from '@/components/board/BoardControls';
import { EventStatusBadge, EventWhen } from '@/components/board/EventFilter';
import PostNav from '@/components/board/PostNav';
import Button from '@/components/ui/Button';
import SiteImage, { imageExists } from '@/components/ui/SiteImage';
import { BOARD_UI, EVENT_UI } from '@/content/board/ui';
import { getEvent, getEvents } from '@/lib/content/board';
import { excerpt, renderMarkdown } from '@/lib/content/markdown';
import { OG_DEFAULTS } from '@/lib/nav';

const LIST = '/customer/event';

type Props = { params: Promise<{ id: string }> };

export async function generateStaticParams() {
  return (await getEvents()).map((e) => ({ id: e.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const event = await getEvent(id);
  if (!event) return { title: BOARD_UI.noPost };
  const description = event.summary || excerpt(event.body);
  const url = `${LIST}/${event.id}`;
  return {
    title: event.title,
    description,
    alternates: { canonical: url },
    // 샘플 게시글은 검색에 노출하지 않는다
    ...(event.sample && { robots: { index: false, follow: true } }),
    openGraph: {
      ...OG_DEFAULTS,
      type: 'article',
      title: `${event.title} | 통인익스프레스`,
      description,
      url,
      ...(imageExists(event.thumbnail.src) && { images: [{ url: event.thumbnail.src, alt: event.thumbnail.alt }] }),
    },
  };
}

/** /customer/event/[id] — 이벤트 상세 */
export default async function Page({ params }: Props) {
  const { id } = await params;
  const event = await getEvent(id);
  if (!event) notFound();

  const all = await getEvents();
  const idx = all.findIndex((e) => e.id === event.id);
  const newer = idx > 0 ? all[idx - 1] : null;
  const older = idx >= 0 && idx < all.length - 1 ? all[idx + 1] : null;
  const link = (e: typeof newer) => (e ? { href: `${LIST}/${e.id}`, title: e.title } : null);
  const period = { startDate: event.startDate, endDate: event.endDate };

  return (
    <main>
      <SubHero path={LIST} />
      <section className="hanji-texture">
        <div className="mx-auto max-w-4xl px-5 py-16 lg:px-8 lg:py-24">
          <article className="overflow-hidden rounded-[28px] border border-ink/10 bg-white">
            <SiteImage
              image={{ src: event.thumbnail.src, alt: event.thumbnail.alt, label: event.title, ratio: '16/9' }}
              sizes="(min-width: 896px) 896px, 100vw"
              preload
            />
            <div className="px-6 py-10 sm:px-12 sm:py-12">
              <header className="border-b border-ink/10 pb-8">
                <div className="flex flex-wrap items-center gap-2">
                  <EventStatusBadge {...period} />
                  {event.sample && <SampleBadge />}
                </div>
                <h2 className="mt-4 font-serif text-2xl font-bold leading-snug sm:text-3xl sm:leading-snug">{event.title}</h2>
                <p className="mt-3 flex items-center gap-1.5 text-[14px] text-ink-700/80">
                  <CalendarDays className="h-4 w-4" aria-hidden="true" />
                  <span className="font-semibold">{EVENT_UI.period}</span>
                  <time dateTime={event.startDate}>{formatDate(event.startDate)}</time> ~{' '}
                  <time dateTime={event.endDate}>{formatDate(event.endDate)}</time>
                </p>
              </header>

              <div className="board-body mt-8" dangerouslySetInnerHTML={{ __html: renderMarkdown(event.body) }} />

              {event.howTo.length > 0 && (
                <section className="mt-10 rounded-3xl bg-hanji p-6 sm:p-8" aria-labelledby="howto">
                  <h3 id="howto" className="font-serif text-lg font-bold">
                    {EVENT_UI.howTo}
                  </h3>
                  <ol className="mt-4 space-y-3">
                    {event.howTo.map((step, i) => (
                      <li key={step} className="flex gap-3 text-[14.5px] leading-relaxed">
                        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ink text-[12px] font-bold text-white">{i + 1}</span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </section>
              )}

              <div className="mt-10">
                <EventWhen
                  {...period}
                  ended={<p className="rounded-2xl bg-hanji-deep px-5 py-4 text-[14px] text-ink-700">{EVENT_UI.endedNotice}</p>}
                  active={
                    event.cta ? (
                      <Button href={event.cta.href} external={event.cta.external} className="px-7 py-4 text-[15px]">
                        {event.cta.label} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        {event.cta.external && <span className="sr-only">(새 창)</span>}
                      </Button>
                    ) : null
                  }
                />
              </div>
            </div>
          </article>

          <PostNav prev={link(older)} next={link(newer)} listHref={LIST} />
        </div>
      </section>
      <PageCta />
    </main>
  );
}
