import type { Metadata } from 'next';
import PageCta from '@/components/layout/PageCta';
import SubHero from '@/components/layout/SubHero';
import FeatureGrid from '@/components/sections/FeatureGrid';
import IntroSplit from '@/components/sections/IntroSplit';
import ProcessSteps from '@/components/sections/ProcessSteps';
import TabNav from '@/components/sections/TabNav';
import { ESTIMATE, GLOBAL_SERVICES, INTERNATIONAL_PAGE, INTERNATIONAL_TABS, OVERSEAS, TYPES } from '@/content/pages/international';
import { pageMetadata } from '@/lib/nav';

const PATH = '/international';

const base = pageMetadata(PATH);
export const metadata: Metadata = {
  ...base,
  description: INTERNATIONAL_PAGE.description,
  openGraph: { ...base.openGraph, description: INTERNATIONAL_PAGE.description },
};

/** /international — 해외이사 */
export default function Page() {
  return (
    <main>
      <SubHero path={PATH} lead={INTERNATIONAL_PAGE.lead} image={INTERNATIONAL_PAGE.heroImage} />
      <TabNav items={INTERNATIONAL_TABS} label="해외이사 목차" />

      {/* 해외 운송 6대 서비스 */}
      <FeatureGrid id="services" tone="hanji" label={GLOBAL_SERVICES.label} title={GLOBAL_SERVICES.title} description={GLOBAL_SERVICES.description} items={GLOBAL_SERVICES.items} columns={3} />

      {/* 01 해외이사 상세 */}
      <FeatureGrid id="overseas" tone="white" label={OVERSEAS.label} title={OVERSEAS.title} description={OVERSEAS.description} items={OVERSEAS.items} columns={4} />

      {/* 서비스 유형 */}
      <ProcessSteps id="types" tone="hanji" numbering="number" label={TYPES.label} title={TYPES.title} description={TYPES.description} steps={TYPES.steps} />

      {/* 예상 견적 — 홈 견적기 '해외이사' 프리셋 */}
      <IntroSplit id="estimate" tone="white" reverse {...ESTIMATE} />

      <PageCta />
    </main>
  );
}
