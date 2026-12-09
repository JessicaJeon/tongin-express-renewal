import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageCta from '@/components/layout/PageCta';
import SubHero from '@/components/layout/SubHero';
import { formatDate, SampleBadge } from '@/components/board/BoardControls';
import PostNav from '@/components/board/PostNav';
import { BOARD_UI } from '@/content/board/ui';
import { getNotice, getNotices } from '@/lib/content/board';
import { excerpt, renderMarkdown } from '@/lib/content/markdown';
import { OG_DEFAULTS } from '@/lib/nav';

const LIST = '/customer/notice';

type Props = { params: Promise<{ id: string }> };

/** 빌드 때 모든 공지 상세를 미리 만든다 */
export async function generateStaticParams() {
  return (await getNotices()).map((n) => ({ id: n.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const notice = await getNotice(id);
  if (!notice) return { title: BOARD_UI.noPost };
  const description = excerpt(notice.body);
  const url = `${LIST}/${notice.id}`;
  return {
    title: notice.title,
    description,
    alternates: { canonical: url },
    // 샘플 게시글은 검색에 노출하지 않는다
    ...(notice.sample && { robots: { index: false, follow: true } }),
    openGraph: { ...OG_DEFAULTS, type: 'article', title: `${notice.title} | 통인익스프레스`, description, url, publishedTime: notice.date },
  };
}

/** /customer/notice/[id] — 공지 상세 */
export default async function Page({ params }: Props) {
  const { id } = await params;
  const notice = await getNotice(id);
  if (!notice) notFound();

  // 목록은 최신순 — 앞 칸이 더 최근 글(다음글), 뒤 칸이 더 오래된 글(이전글)
  const all = await getNotices();
  const idx = all.findIndex((n) => n.id === notice.id);
  const newer = idx > 0 ? all[idx - 1] : null;
  const older = idx >= 0 && idx < all.length - 1 ? all[idx + 1] : null;
  const link = (n: typeof newer) => (n ? { href: `${LIST}/${n.id}`, title: n.title } : null);

  return (
    <main>
      <SubHero path={LIST} />
      <section className="hanji-texture">
        <div className="mx-auto max-w-4xl px-5 py-16 lg:px-8 lg:py-24">
          <article className="rounded-[28px] border border-ink/10 bg-white px-6 py-10 sm:px-12 sm:py-14">
            <header className="border-b border-ink/10 pb-8">
              <div className="flex flex-wrap items-center gap-2">
                {notice.important && (
                  <span className="rounded-full bg-bronze px-2.5 py-1 text-[12px] font-semibold text-white">{BOARD_UI.important}</span>
                )}
                <span className="rounded-full bg-hanji-deep px-2.5 py-1 text-[12px] font-semibold text-ink-700">{notice.category}</span>
                {notice.sample && <SampleBadge />}
              </div>
              <h2 className="mt-4 font-serif text-2xl font-bold leading-snug sm:text-3xl sm:leading-snug">{notice.title}</h2>
              <time dateTime={notice.date} className="mt-3 block text-[13.5px] text-ink-700/80">
                {formatDate(notice.date)}
              </time>
            </header>
            <div className="board-body mt-8" dangerouslySetInnerHTML={{ __html: renderMarkdown(notice.body) }} />
          </article>

          <PostNav prev={link(older)} next={link(newer)} listHref={LIST} />
        </div>
      </section>
      <PageCta />
    </main>
  );
}
