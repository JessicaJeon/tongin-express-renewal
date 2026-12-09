/**
 * 구조화 데이터(JSON-LD) — 값은 lib/company.ts · lib/nav.ts · content/regions.ts 에서만 가져온다.
 * - 홈: Organization + MovingCompany
 * - 서브페이지: BreadcrumbList (SubHero 가 출력)
 */
import { COMPANY, SOCIAL_LINKS } from '@/lib/company';
import { getPage } from '@/lib/nav';
import { SIDO } from '@/content/regions';

const abs = (path: string) => `${COMPANY.url}${path === '/' ? '' : path}`;
const ORG_ID = `${COMPANY.url}/#organization`;

export function organizationJsonLd() {
  const logo = abs('/images/logo.png');
  const sameAs = SOCIAL_LINKS.map((s) => s.url);
  const address = {
    '@type': 'PostalAddress',
    addressRegion: COMPANY.addressParts.region,
    addressLocality: COMPANY.addressParts.locality,
    streetAddress: COMPANY.addressParts.street,
    addressCountry: COMPANY.addressParts.country,
  };
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': ORG_ID,
        name: COMPANY.brandKo,
        legalName: COMPANY.name,
        alternateName: COMPANY.brandEn,
        url: COMPANY.url,
        logo,
        foundingDate: String(COMPANY.since),
        telephone: COMPANY.phone,
        email: COMPANY.email,
        address,
        sameAs,
      },
      {
        '@type': 'MovingCompany',
        '@id': `${COMPANY.url}/#movingcompany`,
        name: COMPANY.brandKo,
        url: COMPANY.url,
        image: logo,
        logo,
        telephone: COMPANY.phone,
        email: COMPANY.email,
        foundingDate: String(COMPANY.since),
        address,
        areaServed: [{ '@type': 'Country', name: '대한민국' }, ...SIDO.map((name) => ({ '@type': 'AdministrativeArea', name }))],
        parentOrganization: { '@id': ORG_ID },
        sameAs,
      },
    ],
  };
}

export function breadcrumbJsonLd(path: string, current?: { label: string; path: string }) {
  const page = getPage(path);
  // 자체 페이지가 없는 그룹 칸(예: 이사서비스)은 빼고, 링크가 있는 칸 + 현재 페이지만 넣는다
  const last = page.breadcrumb.length - 1;
  const items = page.breadcrumb.flatMap((c, i) => (c.href ? [{ name: c.label, url: abs(c.href) }] : i === last ? [{ name: c.label, url: abs(path) }] : []));
  if (current) items.push({ name: current.label, url: abs(current.path) });
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.url })),
  };
}
