import type { Metadata } from 'next';
import PageCta from '@/components/layout/PageCta';
import SubHero from '@/components/layout/SubHero';
import ImageGallery from '@/components/sections/ImageGallery';
import IntroSplit from '@/components/sections/IntroSplit';
import { SHOPPING_GALLERY, SHOPPING_INTRO, SHOPPING_PAGE } from '@/content/pages/shopping';
import { pageMetadata } from '@/lib/nav';

const PATH = '/shopping';

const base = pageMetadata(PATH);
export const metadata: Metadata = {
  ...base,
  description: SHOPPING_PAGE.description,
  openGraph: { ...base.openGraph, description: SHOPPING_PAGE.description },
};

const { mallUrl, mallLabel, consultLabel, consultUrl, ...intro } = SHOPPING_INTRO;
/** 외부 몰 주소가 있으면 몰 버튼을 앞에, 없으면 상담 버튼만 */
const actions = [
  ...(mallUrl ? [{ label: mallLabel, href: mallUrl, external: true }] : []),
  { label: consultLabel, href: consultUrl, external: true },
];

/** /shopping — 입주전용관 */
export default function Page() {
  return (
    <main>
      <SubHero path={PATH} lead={SHOPPING_PAGE.lead} />
      <IntroSplit tone="hanji" {...intro} actions={actions} />
      <ImageGallery tone="white" label={SHOPPING_GALLERY.label} title={SHOPPING_GALLERY.title} images={SHOPPING_GALLERY.images} />
      <PageCta />
    </main>
  );
}
