import type { Metadata } from 'next';
import FaqAccordion from '@/components/sections/FaqAccordion';
import FeatureGrid from '@/components/sections/FeatureGrid';
import ImageGallery from '@/components/sections/ImageGallery';
import IntroSplit from '@/components/sections/IntroSplit';
import PackageTable from '@/components/sections/PackageTable';
import ProcessSteps from '@/components/sections/ProcessSteps';
import StatBand from '@/components/sections/StatBand';
import TabNav from '@/components/sections/TabNav';
import Timeline from '@/components/sections/Timeline';
import PageCta from '@/components/layout/PageCta';
import {
  DEV_FAQ,
  DEV_FEATURES,
  DEV_GALLERY,
  DEV_INTRO,
  DEV_ROWS,
  DEV_STATS,
  DEV_STEPS,
  DEV_TABS,
  DEV_TIERS,
  DEV_TIMELINE,
} from '@/content/pages/dev-blocks';

/**
 * 블록 미리보기 (임시) — 메뉴·사이트맵 제외, 검색 노출 금지.
 * TODO: 3단계 완료 후 이 폴더(app/dev)와 content/pages/dev-blocks.ts 삭제
 */
export const metadata: Metadata = {
  title: '블록 미리보기 (개발용)',
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <main className="pt-[76px]">
      <div className="bg-ink px-5 py-10 text-center text-white">
        <p className="text-xs font-semibold tracking-[0.25em] text-bronze-light">DEV ONLY</p>
        <h1 className="mt-2 font-serif text-3xl font-bold">서브페이지 공통 블록 미리보기</h1>
        <p className="mt-2 text-sm text-white/60">components/sections/* · 모든 내용은 샘플입니다</p>
      </div>
      <TabNav items={DEV_TABS} label="블록 목록" />
      <IntroSplit id="intro" tone="hanji" {...DEV_INTRO} />
      <FeatureGrid id="features" tone="white" label="SAMPLE · FEATURE GRID" title="아이콘 카드 그리드" items={DEV_FEATURES} />
      <ProcessSteps id="process" tone="hanji" label="SAMPLE · PROCESS" title="한자 넘버링 단계" steps={DEV_STEPS} />
      <ProcessSteps tone="white" label="SAMPLE · PROCESS (number)" title="숫자 넘버링 단계" steps={DEV_STEPS.slice(0, 3)} numbering="number" />
      <PackageTable id="package" tone="hanji" label="SAMPLE · PACKAGE" title="등급 비교표" tiers={DEV_TIERS} rows={DEV_ROWS} note="※ 샘플 표입니다. 가격은 넣지 않습니다." />
      <Timeline id="timeline" tone="white" label="SAMPLE · HISTORY" title="연혁" items={DEV_TIMELINE} />
      <StatBand id="stats" label="SAMPLE · STATS" title="큰 숫자 지표" stats={DEV_STATS} />
      <ImageGallery id="gallery" tone="white" label="SAMPLE · GALLERY" title="사진 그리드 (클릭 확대)" images={DEV_GALLERY} />
      <IntroSplit tone="dark" reverse label="SAMPLE · DARK" title="다크 배경 + 이미지 왼쪽" body={DEV_INTRO.body} image={DEV_INTRO.image} />
      <FaqAccordion id="faq" tone="hanji" label="SAMPLE · FAQ" title="자주 묻는 질문" items={DEV_FAQ} jsonLd={false} />
      <PageCta />
    </main>
  );
}
