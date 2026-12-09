import Image from 'next/image';
import { ArrowUpRight, ImageIcon } from 'lucide-react';
import { BLOG_UI } from '@/content/board/ui';
import type { BlogPost } from '@/lib/content/blog';

/** 블로그 글 카드 — 누르면 네이버 블로그 원문을 새 탭으로 */
export default function BlogCard({ post, sizes }: { post: BlogPost; sizes: string }) {
  return (
    <a
      href={post.url}
      target="_blank"
      rel="noopener"
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink/10 bg-white transition duration-300 hover:-translate-y-1 hover:border-bronze/40 hover:shadow-soft"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-hanji-deep">
        {post.thumbnail ? (
          <Image src={post.thumbnail} alt="" fill sizes={sizes} className="object-cover transition duration-500 group-hover:scale-[1.03]" />
        ) : (
          <span className="absolute inset-0 grid place-items-center text-bronze/50" aria-hidden="true">
            <ImageIcon className="h-8 w-8" />
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-2 text-[12.5px] text-ink-700/80">
          {post.category && <span className="rounded-full bg-hanji-deep px-2.5 py-0.5 font-semibold text-ink-700">{post.category}</span>}
          {post.date && <time dateTime={post.date}>{post.date.replaceAll('-', '.')}</time>}
        </div>
        <h3 className="mt-3 line-clamp-2 font-serif text-[17px] font-bold leading-snug group-hover:text-bronze">{post.title}</h3>
        <p className="mt-2 line-clamp-2 flex-1 text-[14px] leading-relaxed text-ink-700/80">{post.summary}</p>
        <span className="mt-5 inline-flex items-center gap-1 text-[13px] font-semibold text-ink-700">
          blog.naver.com <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
        <span className="sr-only">{BLOG_UI.newTab}</span>
      </div>
    </a>
  );
}
