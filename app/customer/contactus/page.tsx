import SimpleInquiryForm from '@/components/forms/SimpleInquiryForm';
import SubHero from '@/components/layout/SubHero';
import { pageMetadata } from '@/lib/nav';

const PATH = '/customer/contactus';

export const metadata = pageMetadata(PATH);

/** /customer/contactus — 고객의소리 접수 (POST /api/inquiry, type: voc) */
export default function Page() {
  return (
    <main>
      <SubHero path={PATH} />
      <SimpleInquiryForm type="voc" />
    </main>
  );
}
