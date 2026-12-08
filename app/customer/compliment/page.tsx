import type { Metadata } from 'next';
import PageCta from '@/components/layout/PageCta';
import SubHero from '@/components/layout/SubHero';
import Section from '@/components/sections/Section';
import ComplimentBoard from '@/components/board/ComplimentBoard';
import { COMPLIMENT_UI } from '@/content/board/ui';
import { getCompliments } from '@/lib/content/board';
import { pageMetadata } from '@/lib/nav';

const PATH = '/customer/compliment';

export const metadata: Metadata = pageMetadata(PATH);

/** /customer/compliment — 칭찬합시다 (이름은 마스킹, 연락처·주소는 데이터에 두지 않음) */
export default async function Page() {
  const items = await getCompliments();
  return (
    <main>
      <SubHero path={PATH} />
      <Section tone="hanji" label={COMPLIMENT_UI.label} title={COMPLIMENT_UI.title} description={COMPLIMENT_UI.description}>
        <ComplimentBoard items={items} />
      </Section>
      <PageCta />
    </main>
  );
}
