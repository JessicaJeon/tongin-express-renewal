import type { Metadata } from 'next';
import PageCta from '@/components/layout/PageCta';
import SubHero from '@/components/layout/SubHero';
import FeatureGrid from '@/components/sections/FeatureGrid';
import IntroSplit from '@/components/sections/IntroSplit';
import { LAND_BENEFITS, LAND_INTRO, LAND_PAGE, LAND_SCOPE } from '@/content/pages/land';
import { pageMetadata } from '@/lib/nav';

const PATH = '/land';

const base = pageMetadata(PATH);
export const metadata: Metadata = {
  ...base,
  description: LAND_PAGE.description,
  openGraph: { ...base.openGraph, description: LAND_PAGE.description },
};

/** /land — 부동산서비스 (중개는 통인부동산중개네트워크 tonginland.com) */
export default function Page() {
  return (
    <main>
      <SubHero path={PATH} lead={LAND_PAGE.lead} />
      <IntroSplit tone="hanji" {...LAND_INTRO} />
      <FeatureGrid tone="white" label={LAND_BENEFITS.label} title={LAND_BENEFITS.title} items={LAND_BENEFITS.items} columns={3} />
      <FeatureGrid tone="hanji" label={LAND_SCOPE.label} title={LAND_SCOPE.title} items={LAND_SCOPE.items} columns={4} />
      <PageCta />
    </main>
  );
}
