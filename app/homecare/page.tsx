import type { Metadata } from 'next';
import PageCta from '@/components/layout/PageCta';
import SubHero from '@/components/layout/SubHero';
import FeatureGrid from '@/components/sections/FeatureGrid';
import IntroSplit from '@/components/sections/IntroSplit';
import TabNav from '@/components/sections/TabNav';
import { CLEANING, CLEANING_STRENGTHS, HOMECARE_PAGE, HOMECARE_TABS, OTHER_SERVICES } from '@/content/pages/homecare';
import { pageMetadata } from '@/lib/nav';

const PATH = '/homecare';

const base = pageMetadata(PATH);
export const metadata: Metadata = {
  ...base,
  description: HOMECARE_PAGE.description,
  openGraph: { ...base.openGraph, description: HOMECARE_PAGE.description },
};

/** /homecare — 토탈홈케어 */
export default function Page() {
  return (
    <main>
      <SubHero path={PATH} lead={HOMECARE_PAGE.lead} image={HOMECARE_PAGE.heroImage} />
      <TabNav items={HOMECARE_TABS} label="토탈홈케어 서비스" />

      {/* 01 입주청소 — 상세 */}
      <IntroSplit id="cleaning" tone="hanji" {...CLEANING} />
      <FeatureGrid tone="white" label={CLEANING_STRENGTHS.label} title={CLEANING_STRENGTHS.title} items={CLEANING_STRENGTHS.items} columns={3} />

      {/* 02~06 — 개요 (카드 id 가 탭 앵커) */}
      <FeatureGrid tone="hanji" label={OTHER_SERVICES.label} title={OTHER_SERVICES.title} description={OTHER_SERVICES.description} items={OTHER_SERVICES.items} columns={3} />

      <PageCta />
    </main>
  );
}
