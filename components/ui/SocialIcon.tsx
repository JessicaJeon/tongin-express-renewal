import type { SocialId } from '@/lib/company';

/**
 * SNS 아이콘 — lucide-react 1.x 에는 브랜드 아이콘이 없어 단순 SVG 로 직접 그림.
 * 장식용(aria-hidden). 링크 이름은 감싸는 <a> 의 aria-label 로 제공한다.
 */
export default function SocialIcon({ id, className = 'h-4 w-4' }: { id: SocialId; className?: string }) {
  switch (id) {
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3L10 15Z" />
        </svg>
      );
    case 'naverBlog':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M4 3h16a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-5.5L12 21l-2.5-3H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm4 4v7h2.6l2.8-4.1V14H16V7h-2.6l-2.8 4.1V7H8Z" />
        </svg>
      );
  }
}
