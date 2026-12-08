import ApplyForm from '@/components/home/ApplyForm';
import Estimator from '@/components/home/Estimator';
import { isAiEnabled } from '@/lib/ai/client';
import SubHero from '@/components/layout/SubHero';
import { pageMetadata } from '@/lib/nav';

const PATH = '/quote';

export const metadata = pageMetadata(PATH);

/** /quote — 실시간 무료견적: 견적 시뮬레이터 + 3단계 신청 폼 (홈과 같은 컴포넌트, 시뮬레이터 결과가 폼으로 이어진다) */
export default function Page() {
  return (
    <main>
      <SubHero path={PATH} />
      <Estimator aiEnabled={isAiEnabled()} />
      <ApplyForm />
    </main>
  );
}
