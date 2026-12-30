import LegalDocument from '@/components/legal/LegalDocument';
import PageCta from '@/components/layout/PageCta';
import SubHero from '@/components/layout/SubHero';
import { getLegalDoc } from '@/lib/legal';
import { pageMetadata } from '@/lib/nav';

const PATH = '/regulation';

export const metadata = pageMetadata(PATH);

/** /regulation — 피해보상규정. 본문: content/legal/regulation.md (원본 _docs/regulation.docx) */
export default function Page() {
  const doc = getLegalDoc('regulation');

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
