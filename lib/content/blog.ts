/**
 * 네이버 블로그 RSS → 최신 글 목록 (서버 전용)
 * - 블로그 주소는 lib/company.ts 의 SOCIAL_LINKS(naverBlog) 에서 가져온다 (하드코딩 금지)
 * - 가벼운 정규식 파싱 (새 패키지 없음). 네이버 RSS 2.0 형식: <item><title|link|category|description|pubDate>
 * - 캐시: 'use cache' + cacheTag('blog'). 성공하면 cacheLife('hours'), 실패하면 cacheLife('minutes') 로 짧게 두어 곧 다시 시도
 */
import { cacheLife, cacheTag } from 'next/cache';
import { SOCIAL_LINKS } from '@/lib/company';

export type BlogPost = {
  /** 네이버 글 번호 */
  id: string;
  title: string;
  /** 원문 주소 (추적용 쿼리 제거) */
  url: string;
  /** 'YYYY-MM-DD' (RSS 의 +0900 날짜 그대로) */
  date: string;
  category: string;
  /** 본문 앞부분 평문 */
  summary: string;
  /** blogthumb.pstatic.net 썸네일 (없으면 null) */
  thumbnail: string | null;
};

export type BlogFeed = { ok: boolean; blogUrl: string; posts: BlogPost[] };

const BLOG_URL = SOCIAL_LINKS.find((s) => s.id === 'naverBlog')?.url ?? '';
/** https://blog.naver.com/tonginhome → tonginhome */
const BLOG_ID = BLOG_URL ? new URL(BLOG_URL).pathname.split('/').filter(Boolean)[0] ?? '' : '';
export const BLOG_RSS_URL = BLOG_ID ? `https://rss.blog.naver.com/${BLOG_ID}.xml` : '';
/** 사이트에 보여 줄 최신 글 수 (블로그 페이지 · 홈 공통) */
export const BLOG_LIMIT = 5;

/** next.config.ts images.remotePatterns 와 짝 — 이 호스트·크기만 허용 */
const THUMB_HOST = 'blogthumb.pstatic.net';
const THUMB_TYPE = 'w2'; // 743×557 정도 (RSS 기본 s3 는 365px 정사각형)

const MONTHS: Record<string, string> = {
  Jan: '01', Feb: '02', Mar: '03', Apr: '04', May: '05', Jun: '06',
  Jul: '07', Aug: '08', Sep: '09', Oct: '10', Nov: '11', Dec: '12',
};

function decodeEntities(s: string): string {
  return s
    .replace(/&#x([0-9a-f]+);/gi, (_, h: string) => String.fromCodePoint(Number.parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d: string) => String.fromCodePoint(Number(d)))
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&amp;/g, '&');
}

/** <tag><![CDATA[...]]></tag> 또는 <tag>...</tag> 의 내용 */
function tagText(xml: string, tag: string): string {
  const m = xml.match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`));
  if (!m) return '';
  const raw = m[1].trim();
  const cdata = raw.match(/^<!\[CDATA\[([\s\S]*?)\]\]>$/);
  return cdata ? cdata[1] : decodeEntities(raw);
}

/** "Mon, 07 Dec 2026 19:00:00 +0900" → "2026-12-07" (작성 시간대 날짜 그대로) */
function toDate(pubDate: string): string {
  const m = pubDate.match(/(\d{1,2})\s+([A-Z][a-z]{2})\s+(\d{4})/);
  return m && MONTHS[m[2]] ? `${m[3]}-${MONTHS[m[2]]}-${m[1].padStart(2, '0')}` : '';
}

function toThumbnail(description: string): string | null {
  const src = description.match(/<img[^>]+src="([^"]+)"/)?.[1];
  if (!src) return null;
  try {
    const u = new URL(decodeEntities(src));
    if (u.protocol !== 'https:' || u.hostname !== THUMB_HOST) return null;
    u.search = `?type=${THUMB_TYPE}`;
    return u.toString();
  } catch {
    return null;
  }
}

function toSummary(description: string, max = 140): string {
  const text = decodeEntities(description.replace(/<[^>]+>/g, ' '))
    .replace(/\.{3,}\s*$/, '')
    .replace(/\s+/g, ' ')
    .trim();
  return text.length > max ? `${text.slice(0, max - 1)}…` : text;
}

function toPost(item: string): BlogPost | null {
  const link = tagText(item, 'link');
  const title = decodeEntities(tagText(item, 'title')).trim();
  let url: URL;
  try {
    url = new URL(link);
  } catch {
    return null;
  }
  if (url.hostname !== 'blog.naver.com' || !title) return null;
  url.search = '';
  const description = tagText(item, 'description');
  return {
    id: url.pathname.split('/').filter(Boolean).pop() ?? link,
    title,
    url: url.toString(),
    date: toDate(tagText(item, 'pubDate')),
    category: decodeEntities(tagText(item, 'category')).trim(),
    summary: toSummary(description),
    thumbnail: toThumbnail(description),
  };
}

export function parseRss(xml: string): BlogPost[] {
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((m) => toPost(m[1])).filter((p): p is BlogPost => p !== null);
}

/** 최신 글 목록 — 실패하거나 글이 없으면 ok:false / 빈 목록 (화면은 빈 상태 안내) */
export async function getBlogPosts(): Promise<BlogFeed> {
  'use cache';
  cacheTag('blog');
  if (!BLOG_RSS_URL) {
    cacheLife('minutes');
    return { ok: false, blogUrl: BLOG_URL, posts: [] };
  }
  try {
    const res = await fetch(BLOG_RSS_URL, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error(`RSS ${res.status}`);
    const posts = parseRss(await res.text())
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, BLOG_LIMIT);
    if (posts.length > 0) cacheLife('hours');
    else cacheLife('minutes');
    return { ok: posts.length > 0, blogUrl: BLOG_URL, posts };
  } catch (err) {
    console.error('[blog] RSS 읽기 실패:', err instanceof Error ? err.message : err);
    cacheLife('minutes');
    return { ok: false, blogUrl: BLOG_URL, posts: [] };
  }
}
