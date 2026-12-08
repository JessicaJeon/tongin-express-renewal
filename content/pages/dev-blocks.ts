/**
 * /dev/blocks 미리보기용 샘플 데이터 — 실제 페이지에 쓰지 않는다. 3단계 끝나면 페이지와 함께 삭제.
 * 모든 수치·문구는 "샘플"이다.
 */
import { Award, Gem, HeartHandshake, Leaf, ShieldCheck, Sparkles } from 'lucide-react';
import type { FaqItem } from '@/components/sections/FaqAccordion';
import type { FeatureItem } from '@/components/sections/FeatureGrid';
import type { PackageRow, PackageTier } from '@/components/sections/PackageTable';
import type { ProcessStep } from '@/components/sections/ProcessSteps';
import type { StatItem } from '@/components/sections/StatBand';
import type { TabItem } from '@/components/sections/TabNav';
import type { TimelineItem } from '@/components/sections/Timeline';
import type { ImageSpec } from '@/components/ui/SiteImage';

export const DEV_TABS: TabItem[] = [
  { label: 'IntroSplit', href: '#intro' },
  { label: 'FeatureGrid', href: '#features' },
  { label: 'ProcessSteps', href: '#process' },
  { label: 'PackageTable', href: '#package' },
  { label: 'Timeline', href: '#timeline' },
  { label: 'StatBand', href: '#stats' },
  { label: 'ImageGallery', href: '#gallery' },
  { label: 'FaqAccordion', href: '#faq' },
];

export const DEV_INTRO = {
  label: 'SAMPLE · INTRO SPLIT',
  title: '텍스트와 이미지를 나란히 두는 소개 블록',
  body: [
    '샘플 문단입니다. 왼쪽에는 이야기를, 오른쪽에는 사진을 둡니다. 모바일에서는 글이 먼저, 사진이 다음에 놓입니다.',
    '이미지 파일이 아직 없으면 브랜드 색 자리표시자에 용도와 권장 비율, 넣을 경로가 표시됩니다.',
  ],
  points: ['1:1 베테랑 전담팀', '특수 포장재 100% 정품', '7일 무상 사후 점검'],
  image: { src: '/images/dev/intro.jpg', alt: '샘플 이미지', label: '소개 섹션 사진 (샘플)', ratio: '4/3' } satisfies ImageSpec,
  actions: [
    { label: '무료견적 보기', href: '/#estimator' },
    { label: '외부 링크 예시', href: 'https://tonginland.com/', external: true },
  ],
};

export const DEV_FEATURES: FeatureItem[] = [
  { icon: Gem, eng: 'ROOTS', title: '근본', desc: '샘플 설명입니다. 카드 3~6개를 같은 틀로 보여줍니다.' },
  { icon: Award, eng: 'CRAFT', title: '장인', desc: '아이콘은 lucide-react 아이콘을 데이터에서 지정합니다.' },
  { icon: HeartHandshake, eng: 'TRUST', title: '신뢰', desc: '링크가 있으면 카드 아래에 view detail 형태로 붙습니다.', link: { label: 'view detail', href: '/company' } },
  { icon: ShieldCheck, title: '안전 보관', desc: '영문 소제목 없이도 쓸 수 있습니다.' },
  { icon: Leaf, title: '친환경 시공', desc: '샘플 카드입니다.' },
  { icon: Sparkles, title: '사후 관리', desc: '샘플 카드입니다.' },
];

export const DEV_STEPS: ProcessStep[] = [
  { title: '상담 신청', desc: '샘플 단계 설명입니다.' },
  { title: '방문 견적', desc: '샘플 단계 설명입니다.' },
  { title: '입고·보관', desc: '샘플 단계 설명입니다.' },
  { title: '출고·배치', desc: '샘플 단계 설명입니다.' },
];

export const DEV_TIERS: PackageTier[] = [
  { name: 'Standard', sub: '샘플' },
  { name: 'Premium', sub: '샘플', highlight: true },
  { name: 'VVIP', sub: '샘플' },
];

export const DEV_ROWS: PackageRow[] = [
  { label: '포장재 (샘플 값)', values: ['샘플', '샘플', '샘플'] },
  { label: '바닥·벽 보호', values: [true, true, true] },
  { label: '가구 재배치', values: [false, true, true] },
  { label: '전담 디렉터', values: [false, false, true] },
];

export const DEV_TIMELINE: TimelineItem[] = [
  { year: '0000', events: ['샘플 연혁 항목입니다.'] },
  { year: '0001', events: ['샘플 연혁 항목 1', '샘플 연혁 항목 2'] },
  { year: '0002', events: ['샘플 연혁 항목입니다.'] },
];

export const DEV_STATS: StatItem[] = [
  { value: 100, unit: '+', label: 'SAMPLE', desc: '샘플 지표' },
  { value: 17, unit: '개', label: 'SAMPLE', desc: '샘플 지표' },
  { value: 365, unit: '일', label: 'SAMPLE', desc: '샘플 지표' },
  { value: 7, unit: '일', label: 'SAMPLE', desc: '샘플 지표' },
];

export const DEV_GALLERY: ImageSpec[] = [1, 2, 3, 4, 5, 6].map((n) => ({
  src: `/images/dev/gallery-${n}.jpg`,
  alt: `샘플 사진 ${n}`,
  label: `갤러리 사진 ${n} (샘플)`,
  ratio: '4/3' as const,
}));

export const DEV_FAQ: FaqItem[] = [
  { q: '샘플 질문 1입니다.', a: '샘플 답변입니다. 한 번에 하나만 열립니다.' },
  { q: '샘플 질문 2입니다.', a: '샘플 답변입니다.' },
  { q: '샘플 질문 3입니다.', a: '샘플 답변입니다.' },
];
