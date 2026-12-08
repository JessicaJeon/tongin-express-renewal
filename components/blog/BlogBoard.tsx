'use client';

import { useState } from 'react';
import { BOARD_UI, BLOG_UI } from '@/content/board/ui';
import type { BlogPost } from '@/lib/content/blog';
import BlogCard from './BlogCard';

const STEP = 12;

/** 블로그 목록 — 카테고리가 2개 이상일 때만 필터 탭, 12개씩 더보기 */
export default function BlogBoard({ posts }: { posts: readonly BlogPost[] }) {
  const categories = [...new Set(posts.map((p) => p.category).filter(Boolean))];
  const [category, setCategory] = useState('');
  const [limit, setLimit] = useState(STEP);

  const filtered = category ? posts.filter((p) => p.category === category) : posts;
  const shown = filtered.slice(0, limit);

  return (
    <>
      {categories.length >= 2 && (
        <div role="group" aria-label={BLOG_UI.categoryLabel} className="no-scrollbar relative -mx-5 mb-8 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
          {['', ...categories].map((c) => (
            <button
              key={c || 'all'}
              type="button"
              aria-pressed={category === c}
              onClick={() => {
                setCategory(c);
                setLimit(STEP);
              }}
              className="chip shrink-0 rounded-full border border-ink/15 bg-white px-4 py-2 text-[13.5px] font-semibold text-ink-700 transition hover:border-ink"
            >
              {c || BOARD_UI.all}
            </button>
          ))}
        </div>
      )}

      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <li key={p.id}>
            <BlogCard post={p} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
          </li>
        ))}
      </ul>

      {shown.length < filtered.length && (
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => setLimit((n) => n + STEP)}
            className="rounded-full border border-ink/15 bg-white px-7 py-3.5 text-[14px] font-semibold transition hover:border-ink"
          >
            {BLOG_UI.more}
          </button>
        </div>
      )}
    </>
  );
}
