import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import BlogCard from '@/components/blog/BlogCard';
import Reveal from '@/components/ui/Reveal';
import SectionTitle from '@/components/ui/SectionTitle';
import { BLOG } from '@/content/home';
import { getBlogPosts } from '@/lib/content/blog';

/* ===== 6-1. 블로그 최신 글 3개 — RSS 를 읽지 못하면 섹션을 숨긴다 ===== */
export default async function BlogLatest() {
  const { ok, posts } = await getBlogPosts();
  if (!ok) return null;
  const latest = posts.slice(0, 3);

  return (
    <section id="blog" className="hanji-texture">
      <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
        <Reveal className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionTitle label={BLOG.label} title={BLOG.title} description={BLOG.description} />
          <Link
            href="/blog"
            className="inline-flex shrink-0 items-center gap-1.5 self-start border-b border-ink/30 pb-0.5 text-[14px] font-semibold transition hover:border-bronze hover:text-bronze md:self-auto"
          >
            {BLOG.more} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>
        <ul className="grid gap-6 md:grid-cols-3">
          {latest.map((p, i) => (
            <Reveal as="li" key={p.id} delay={i * 0.08}>
              <BlogCard post={p} sizes="(min-width: 768px) 33vw, 100vw" />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
