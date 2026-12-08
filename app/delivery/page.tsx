import type { Metadata } from 'next';
import PageCta from '@/components/layout/PageCta';
import SubHero from '@/components/layout/SubHero';
import FeatureGrid from '@/components/sections/FeatureGrid';
import IntroSplit from '@/components/sections/IntroSplit';
import PackageTable from '@/components/sections/PackageTable';
import ProcessSteps from '@/components/sections/ProcessSteps';
import TabNav from '@/components/sections/TabNav';
import { CONCIERGE, CORPORATE, DELIVERY_PAGE, DELIVERY_PROCESS, DELIVERY_TABS, PACKAGES, SERVICES } from '@/content/pages/delivery';
import { pageMetadata } from '@/lib/nav';

const PATH = '/delivery';

const base = pageMetadata(PATH);
export const metadata: Metadata = {
  ...base,
  description: DELIVERY_PAGE.description,
  openGraph: { ...base.openGraph, description: DELIVERY_PAGE.description },
};

/** /delivery — 국내이사 */
export default function Page() {
  return (
    <main>
      <SubHero path={PATH} lead={DELIVERY_PAGE.lead} image={DELIVERY_PAGE.heroImage} />
      <TabNav items={DELIVERY_TABS} label="국내이사 목차" />

      {/* 다섯 가지 이사 서비스 — 카드 id 가 탭 앵커 */}
      <FeatureGrid tone="hanji" label={SERVICES.label} title={SERVICES.title} description={SERVICES.description} items={SERVICES.items} columns={3} />

      {/* 무브제 컨시어지 */}
      <IntroSplit id="concierge" tone="dark" {...CONCIERGE} />

      {/* 기업 고객 (임직원 발령이사) */}
      <FeatureGrid id="corporate" tone="white" label={CORPORATE.label} title={CORPORATE.title} description={CORPORATE.description} items={CORPORATE.items} columns={4} />

      {/* 등급 비교 */}
      <PackageTable
        id="packages"
        tone="hanji"
        label={PACKAGES.label}
        title={PACKAGES.title}
        description={PACKAGES.description}
        tiers={PACKAGES.tiers}
        rows={PACKAGES.rows}
        note={PACKAGES.note}
      />

      {/* 진행 절차 */}
      <ProcessSteps id="process" tone="white" label={DELIVERY_PROCESS.label} title={DELIVERY_PROCESS.title} description={DELIVERY_PROCESS.description} steps={DELIVERY_PROCESS.steps} />

      <PageCta />
    </main>
  );
}
