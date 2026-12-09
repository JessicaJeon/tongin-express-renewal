import Link from 'next/link';
import { ChevronDown, ChevronUp, List } from 'lucide-react';
import { BOARD_UI } from '@/content/board/ui';

type PostLink = { href: string; title: string } | null;

/** 상세 하단 — 이전글(더 오래된 글) / 다음글(더 최근 글) / 목록으로 */
export default function PostNav({ prev, next, listHref }: { prev: PostLink; next: PostLink; listHref: string }) {
  const rows = [
    { label: BOARD_UI.nextPost, icon: ChevronUp, post: next },
    { label: BOARD_UI.prevPost, icon: ChevronDown, post: prev },
  ];
  return (
    <div className="mt-14">
      <ul className="divide-y divide-ink/10 overflow-hidden rounded-3xl border border-ink/10 bg-white">
        {rows.map(({ label, icon: Icon, post }) => (
          <li key={label}>
            {post ? (
              <Link href={post.href} className="group flex items-center gap-4 px-5 py-4 transition hover:bg-hanji sm:px-7">
                <span className="flex w-20 shrink-0 items-center gap-1.5 text-[13px] font-semibold text-ink-700/80">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {label}
                </span>
                <span className="truncate text-[14.5px] font-medium group-hover:text-bronze">{post.title}</span>
              </Link>
            ) : (
              <div className="flex items-center gap-4 px-5 py-4 text-ink-700/40 sm:px-7">
                <span className="flex w-20 shrink-0 items-center gap-1.5 text-[13px] font-semibold">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {label}
                </span>
                <span className="text-[14px]">{BOARD_UI.noPost}</span>
              </div>
            )}
          </li>
        ))}
      </ul>
      <div className="mt-8 text-center">
        <Link
          href={listHref}
          className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-6 py-3 text-[14px] font-semibold transition hover:border-ink"
        >
          <List className="h-4 w-4" aria-hidden="true" />
          {BOARD_UI.toList}
        </Link>
      </div>
    </div>
  );
}
