import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import PageCta from '@/components/layout/PageCta';
import SubHero from '@/components/layout/SubHero';
import Section from '@/components/sections/Section';
import BlogBoard from '@/components/blog/BlogBoard';
import Button from '@/components/ui/Button';
import { BLOG_UI } from '@/content/board/ui';
import { getBlogPosts } from '@/lib/content/blog';
import { pageMetadata } from '@/lib/nav';

const PATH = '/blog';

const base = pageMetadata(PATH);
export const metadata: Metadata = { ...base, description: BLOG_UI.description, openGraph: { ...base.openGraph, description: BLOG_UI.description } };

/** /blog — 네이버 블로그 RSS 최신 글 (캐시 1시간, 실패 시 빈 상태) */
export default async function Page() {
  const { ok, posts, blogUrl } = await getBlogPosts();

  return (
    <main>
      <SubHero path={PATH} />
      <Section tone="hanji" label={BLOG_UI.label} title={BLOG_UI.title} description={BLOG_UI.description}>
        {ok ? (
          <BlogBoard posts={posts} />
        ) : (
          <div className="rounded-3xl border border-dashed border-ink/15 bg-white px-6 py-16 text-center">
            <p className="font-serif text-lg font-bold">{BLOG_UI.emptyTitle}</p>
            <p className="mt-2 text-[14px] text-ink-700/80">{BLOG_UI.emptyDesc}</p>
          </div>
        )}
        {blogUrl && (
          <div className="mt-10 text-center">
            <Button href={blogUrl} external variant="dark" className="px-7 py-4 text-[15px]">
              {BLOG_UI.visit} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">(새 창)</span>
            </Button>
          </div>
        )}
      </Section>
      <PageCta />
    </main>
  );
}
