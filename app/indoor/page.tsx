import type { Metadata } from 'next';
import PageCta from '@/components/layout/PageCta';
import SubHero from '@/components/layout/SubHero';
import FaqAccordion from '@/components/sections/FaqAccordion';
import FeatureGrid from '@/components/sections/FeatureGrid';
import ImageGallery from '@/components/sections/ImageGallery';
import ProcessSteps from '@/components/sections/ProcessSteps';
import TabNav from '@/components/sections/TabNav';
import { INDOOR_FEATURES, INDOOR_GALLERY, INDOOR_PAGE } from '@/content/pages/indoor';
import { STORAGE_FAQ, STORAGE_PROCESS, STORAGE_TABS } from '@/content/pages/storage';
import { pageMetadata } from '@/lib/nav';

const PATH = '/indoor';

const base = pageMetadata(PATH);
export const metadata: Metadata = {
  ...base,
  description: INDOOR_PAGE.description,
  openGraph: { ...base.openGraph, description: INDOOR_PAGE.description },
};

/** /indoor — 실내창고 */
export default function Page() {
  return (
    <main>
      <SubHero path={PATH} lead={INDOOR_PAGE.lead} image={INDOOR_PAGE.heroImage} />
      <TabNav items={STORAGE_TABS} label="보관이사 창고 선택" />

      <FeatureGrid tone="hanji" label={INDOOR_FEATURES.label} title={INDOOR_FEATURES.title} description={INDOOR_FEATURES.description} items={INDOOR_FEATURES.items} columns={4} />

      <ProcessSteps tone="white" label={STORAGE_PROCESS.label} title={STORAGE_PROCESS.title} description={STORAGE_PROCESS.description} steps={STORAGE_PROCESS.steps} />

      <ImageGallery tone="hanji" label={INDOOR_GALLERY.label} title={INDOOR_GALLERY.title} images={INDOOR_GALLERY.images} />

      {/* FAQ — 답변이 초안이라 JSON-LD 끔 (TODO: 담당 부서 확인 후 jsonLd 켜기) */}
      <FaqAccordion tone="white" label={STORAGE_FAQ.label} title={STORAGE_FAQ.title} description={STORAGE_FAQ.description} items={STORAGE_FAQ.items} jsonLd={false} />

      <PageCta />
    </main>
  );
}
