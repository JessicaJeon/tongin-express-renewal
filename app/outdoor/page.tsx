import type { Metadata } from 'next';
import PageCta from '@/components/layout/PageCta';
import SubHero from '@/components/layout/SubHero';
import FaqAccordion from '@/components/sections/FaqAccordion';
import FeatureGrid from '@/components/sections/FeatureGrid';
import ImageGallery from '@/components/sections/ImageGallery';
import InfoPanel from '@/components/sections/InfoPanel';
import ProcessSteps from '@/components/sections/ProcessSteps';
import TabNav from '@/components/sections/TabNav';
import { OUTDOOR_FEATURES, OUTDOOR_GALLERY, OUTDOOR_PAGE, OUTDOOR_LOCATION } from '@/content/pages/outdoor';
import { STORAGE_FAQ, STORAGE_PROCESS, STORAGE_TABS } from '@/content/pages/storage';
import { pageMetadata } from '@/lib/nav';

const PATH = '/outdoor';

const base = pageMetadata(PATH);
export const metadata: Metadata = {
  ...base,
  description: OUTDOOR_PAGE.description,
  openGraph: { ...base.openGraph, description: OUTDOOR_PAGE.description },
};

/** /outdoor — 실외창고 */
export default function Page() {
  return (
    <main>
      <SubHero path={PATH} lead={OUTDOOR_PAGE.lead} image={OUTDOOR_PAGE.heroImage} />
      <TabNav items={STORAGE_TABS} label="보관이사 창고 선택" />

      <FeatureGrid tone="hanji" label={OUTDOOR_FEATURES.label} title={OUTDOOR_FEATURES.title} description={OUTDOOR_FEATURES.description} items={OUTDOOR_FEATURES.items} columns={4} />

      <ProcessSteps tone="white" label={STORAGE_PROCESS.label} title={STORAGE_PROCESS.title} description={STORAGE_PROCESS.description} steps={STORAGE_PROCESS.steps} />

      <ImageGallery tone="hanji" label={OUTDOOR_GALLERY.label} title={OUTDOOR_GALLERY.title} images={OUTDOOR_GALLERY.images} />

      {/* 찾아오시는 길 */}
      <InfoPanel id="location" tone="white" label={OUTDOOR_LOCATION.label} title={OUTDOOR_LOCATION.title} rows={OUTDOOR_LOCATION.rows} actions={OUTDOOR_LOCATION.actions} />

      {/* FAQ — 답변이 초안이라 JSON-LD 끔 (TODO: 담당 부서 확인 후 jsonLd 켜기) */}
      <FaqAccordion tone="hanji" label={STORAGE_FAQ.label} title={STORAGE_FAQ.title} description={STORAGE_FAQ.description} items={STORAGE_FAQ.items} jsonLd={false} />

      <PageCta />
    </main>
  );
}
