import type { MetadataRoute } from 'next';
import { COMPANY } from '@/lib/company';
import { SITEMAP } from '@/lib/nav';
import { getEvents, getNotices } from '@/lib/content/board';

/**
 * /sitemap.xml — lib/nav.ts 의 모든 페이지 + 게시판 상세(공지·이벤트).
 * 샘플 게시글(sample: true)은 검색에 노출되지 않도록 넣지 않는다 (상세 페이지도 noindex).
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const url = (path: string) => `${COMPANY.url}${path === '/' ? '' : path}`;
  const [notices, events] = await Promise.all([getNotices(), getEvents()]);

  return [
    ...SITEMAP.map((path) => ({ url: url(path), priority: path === '/' ? 1 : path === '/quote' ? 0.9 : 0.7 })),
    ...notices.filter((n) => !n.sample).map((n) => ({ url: url(`/customer/notice/${n.id}`), lastModified: n.date, priority: 0.4 })),
    ...events.filter((e) => !e.sample).map((e) => ({ url: url(`/customer/event/${e.id}`), lastModified: e.startDate, priority: 0.4 })),
  ];
}
