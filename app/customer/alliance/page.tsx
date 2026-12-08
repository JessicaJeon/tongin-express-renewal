import SimpleInquiryForm from '@/components/forms/SimpleInquiryForm';
import SubHero from '@/components/layout/SubHero';
import { pageMetadata } from '@/lib/nav';

const PATH = '/customer/alliance';

export const metadata = pageMetadata(PATH);

/** /customer/alliance — 제휴문의 접수 (POST /api/inquiry, type: alliance) */
export default function Page() {
  return (
    <main>
      <SubHero path={PATH} />
      <SimpleInquiryForm type="alliance" />
    </main>
  );
}
