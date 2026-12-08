import ComingSoon from '@/components/layout/ComingSoon';
import PageCta from '@/components/layout/PageCta';
import SubHero from '@/components/layout/SubHero';
import { pageMetadata } from '@/lib/nav';

const PATH = '/customer/franchisee';

export const metadata = pageMetadata(PATH);

/** /customer/franchisee — 준비 중. TODO(3단계): <ComingSoon /> 자리에 페이지 내용 추가 */
export default function Page() {
  return (
    <main>
      <SubHero path={PATH} />
      <ComingSoon />
      <PageCta />
    </main>
  );
}
