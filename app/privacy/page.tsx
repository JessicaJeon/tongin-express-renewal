import LegalDocument from '@/components/legal/LegalDocument';
import PageCta from '@/components/layout/PageCta';
import SubHero from '@/components/layout/SubHero';
import { getLegalDoc } from '@/lib/legal';
import { pageMetadata } from '@/lib/nav';

const PATH = '/privacy';

export const metadata = pageMetadata(PATH);

/** /privacy — 개인정보처리방침. 본문: content/legal/privacy.md (피해보상규정과 같은 문서 화면) */
export default function Page() {
  const doc = getLegalDoc('privacy');

  return (
    <main>
      <div className="print:hidden">
        <SubHero path={PATH} />
      </div>

      <LegalDocument doc={doc} />

      <div className="print:hidden">
        <PageCta />
      </div>
    </main>
  );
}
