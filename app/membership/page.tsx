import type { Metadata } from 'next';
import PageCta from '@/components/layout/PageCta';
import SubHero from '@/components/layout/SubHero';
import FeatureGrid from '@/components/sections/FeatureGrid';
import { MEMBERSHIP_CATEGORIES, MEMBERSHIP_PAGE } from '@/content/pages/membership';
import { pageMetadata } from '@/lib/nav';

const PATH = '/membership';

const base = pageMetadata(PATH);
export const metadata: Metadata = {
  ...base,
  description: MEMBERSHIP_PAGE.description,
  openGraph: { ...base.openGraph, description: MEMBERSHIP_PAGE.description },
};

/** /membership — 통인멤버십 (카테고리 카드만. TODO: 22개 서비스 항목) */
export default function Page() {
  return (
    <main>
      <SubHero path={PATH} lead={MEMBERSHIP_PAGE.lead} />
      <FeatureGrid
        tone="hanji"
        label={MEMBERSHIP_CATEGORIES.label}
        title={MEMBERSHIP_CATEGORIES.title}
        description={MEMBERSHIP_CATEGORIES.description}
        items={MEMBERSHIP_CATEGORIES.items}
        columns={4}
      />
      <PageCta />
    </main>
  );
}
