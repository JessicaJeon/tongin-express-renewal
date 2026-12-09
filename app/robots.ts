import type { MetadataRoute } from 'next';
import { COMPANY } from '@/lib/company';
import { isIndexable } from '@/lib/site';

/** /robots.txt — 공개 전(lib/site.ts)에는 전체 차단, 공개 후에는 API 경로만 제외 */
export default function robots(): MetadataRoute.Robots {
  if (!isIndexable()) return { rules: { userAgent: '*', disallow: '/' } };
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    sitemap: `${COMPANY.url}/sitemap.xml`,
    host: COMPANY.url,
  };
}
