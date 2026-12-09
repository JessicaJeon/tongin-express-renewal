import type { MetadataRoute } from 'next';
import { COMPANY } from '@/lib/company';

/** /robots.txt — API 경로는 검색 수집에서 제외 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    sitemap: `${COMPANY.url}/sitemap.xml`,
    host: COMPANY.url,
  };
}
