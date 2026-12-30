import type { Metadata } from 'next';
import { ArrowDown } from 'lucide-react';
import PageCta from '@/components/layout/PageCta';
import SubHero from '@/components/layout/SubHero';
import Section from '@/components/sections/Section';
import FranchiseMaps from '@/components/board/FranchiseMaps';
import SimpleInquiryForm from '@/components/forms/SimpleInquiryForm';
import Button from '@/components/ui/Button';
import { FRANCHISEE_UI } from '@/content/board/ui';
import { pageMetadata } from '@/lib/nav';

const PATH = '/customer/franchisee';

export const metadata: Metadata = pageMetadata(PATH);

/** /customer/franchisee — 전국 가맹점 현황 지도 + 가맹 상담 신청 */
export default function Page() {
  return (
    <main>
      <SubHero path={PATH} />
      <Section tone="white" label={FRANCHISEE_UI.label} title={FRANCHISEE_UI.title} description={FRANCHISEE_UI.description}>
        <FranchiseMaps />
        <div className="mt-10 flex justify-center">
          <Button href="#apply" variant="primary" className="px-7 py-4 text-[15px]">
            {FRANCHISEE_UI.applyCta} <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </Section>
      <SimpleInquiryForm type="franchise" id="apply" />
      <PageCta />
    </main>
  );
}
