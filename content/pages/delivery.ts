/**
 * /delivery 국내이사 콘텐츠
 * - 정보 구조·사실(서비스 이름, 패키지 항목·값, 컨시어지 업무)은 기존 tonginexp.com/delivery 기준 (2026-12-08 확인)
 * - 문장은 CLAUDE.md 톤으로 새로 작성. 가격은 넣지 않음
 * - 이미지: public/images/delivery/ (파일이 없으면 자리표시자)
 */
import { Building2, Clock, Crown, Home, KeyRound, ShieldCheck, Smile, UserCheck, Users } from 'lucide-react';
import type { FeatureItem } from '@/components/sections/FeatureGrid';
import type { PackageRow, PackageTier } from '@/components/sections/PackageTable';
import type { ProcessStep } from '@/components/sections/ProcessSteps';
import type { TabItem } from '@/components/sections/TabNav';
import type { ImageSpec } from '@/components/ui/SiteImage';
import { PROCESS } from '@/content/home';
import { FAMILY_SITES } from '@/lib/company';

const site = (name: string) => FAMILY_SITES.find((s) => s.name === name)?.url ?? '/';

export const DELIVERY_PAGE = {
  lead: '가정과 원룸, 기업 사무실, 임직원 발령까지. 100년의 포장 기술로 모든 형태의 이사를 한 기준으로 책임집니다.',
  description:
    '무브제이사·가정이사·원(투)룸이사·기업이사·임직원 발령이사. 통인익스프레스 국내 포장이사의 서비스와 등급별 구성, 진행 절차를 안내합니다.',
  heroImage: { src: '/images/delivery/hero.jpg', alt: '아파트 단지에 정차한 통인익스프레스 이사 트럭' },
} as const;

export const DELIVERY_TABS: TabItem[] = [
  { label: '무브제이사', href: '#movjet' },
  { label: '가정이사', href: '#family' },
  { label: '원(투)룸이사', href: '#studio' },
  { label: '기업이사', href: '#office' },
  { label: '임직원 발령이사', href: '#relocation' },
  { label: '등급 비교', href: '#packages' },
  { label: '진행 절차', href: '#process' },
];

/* ---------- 다섯 가지 이사 서비스 ---------- */
export const SERVICES = {
  label: 'MOVING SERVICE',
  title: '다섯 가지 이사 서비스',
  description: '전담 디렉터가 함께하는 무브제 컨시어지부터 기업 전속 임직원 발령이사까지, 이사의 규모와 목적에 맞는 방식을 고르실 수 있습니다.',
  items: [
    {
      id: 'movjet',
      icon: Crown,
      eng: 'MOVJET CONCIERGE',
      title: '무브제이사',
      desc: '전담 디렉터 한 사람이 이사 전 준비부터 당일 현장, 이사 후 마무리까지 처음과 끝을 함께 관리하는 컨시어지 이사입니다.',
      link: { label: '컨시어지 자세히', href: '#concierge' },
    },
    {
      id: 'family',
      icon: Home,
      eng: 'FAMILY MOVING',
      title: '가정이사',
      desc: '가족의 살림 규모와 생활 방식에 맞춰 포장과 운송, 정리·수납까지 이어지는 통인의 대표 포장이사입니다. 세 가지 등급 중에서 선택하실 수 있습니다.',
      link: { label: '등급 비교 보기', href: '#packages' },
    },
    {
      id: 'studio',
      icon: KeyRound,
      eng: 'STUDIO MOVING',
      title: '원(투)룸이사',
      desc: '살림이 적어도 포장의 기준은 같습니다. 1~2인 가구의 이사도 가정이사와 동일한 등급 구성으로 정성껏 옮깁니다.',
      link: { label: '등급 비교 보기', href: '#packages' },
    },
    {
      id: 'office',
      icon: Building2,
      eng: 'OFFICE MOVING',
      title: '기업이사',
      desc: '사무실과 연구 공간의 이전을 업무 공백이 생기지 않도록 사전 조사와 일정 계획, 재배치까지 체계적으로 진행합니다.',
      link: { label: '기업이전 전문 사이트', href: site('통인익스프레스 기업이전'), external: true },
    },
    {
      id: 'relocation',
      icon: Users,
      eng: 'CORPORATE RELOCATION',
      title: '임직원 발령이사',
      desc: '기업 전속 계약으로 임직원의 발령 이사를 한 창구에서 처리합니다. 담당 부서는 요청만 남기시면 이후 과정은 통인이 맡습니다.',
      link: { label: '기업 고객 혜택 보기', href: '#corporate' },
    },
  ] satisfies FeatureItem[],
} as const;

/* ---------- 기업 고객 (임직원 발령이사) ---------- */
export const CORPORATE = {
  label: 'FOR CORPORATE CLIENTS',
  title: '기업 고객을 위한 네 가지 약속',
  description: '임직원 발령이사를 맡기시는 기업과 담당 부서의 수고를 덜어 드리는 것부터 생각합니다.',
  items: [
    { icon: Clock, title: '시간과 비용의 절감', desc: '이사업체를 따로 찾고 견적을 비교하는 과정 없이 한 번의 요청으로 진행됩니다.' },
    { icon: Smile, title: '임직원 만족도 향상', desc: '접수부터 완료까지 원스톱으로 처리해 발령받은 임직원의 부담을 줄입니다.' },
    { icon: ShieldCheck, title: '이사 전후의 세심한 관리', desc: '이사 전후 해피콜과 문자 안내로 진행 상황을 빠짐없이 공유합니다.' },
    { icon: UserCheck, title: '신속한 업무 처리', desc: '기업별 전담 담당자를 따로 배정해 요청과 문의에 바로 응대합니다.' },
  ] satisfies FeatureItem[],
} as const;

/* ---------- 무브제 컨시어지 (IntroSplit) ---------- */
export const CONCIERGE = {
  label: 'MOVJET CONCIERGE',
  title: '전담 디렉터 한 사람이\n이사의 처음과 끝을 지킵니다',
  body: [
    '무브제 컨시어지는 VIP 고객을 위한 1:1 전담 서비스입니다. 디렉터가 이사 전 계획을 세우고, 당일 현장을 감독하며, 새 집에서의 일상이 자리 잡을 때까지 곁에서 챙깁니다.',
    '여러 업체와 따로 연락할 필요 없이, 이사에 얽힌 일들을 디렉터 한 사람에게 맡기시면 됩니다.',
  ],
  points: [
    '이사 전 준비 — 일정 계획과 이웃 사전 양해 안내',
    '이사 당일 — 현장 감독과 작업 지원',
    '귀중품 — 별도 분리 운반',
    '원상 복원 — 이사 후 공간 정리와 복원',
    '가전 설치·렌탈 업체 연락 대행',
    '인테리어·홈스타일링 미팅 조율',
    '반려동물 스트레스 케어',
    '관공서 행정 처리 지원',
  ],
  actions: [{ label: '무브제 사이트 바로가기', href: site('무브제'), external: true }],
  image: {
    src: '/images/delivery/concierge.jpg',
    alt: '태블릿으로 현장을 점검하는 담당자와 상자를 포장하는 작업자',
    label: '무브제 디렉터 현장 사진',
    ratio: '4/3',
  } satisfies ImageSpec,
} as const;

/* ---------- 등급 비교 (PackageTable) — 항목·값은 기존 페이지 그대로, 가격 없음 ---------- */
export const PACKAGES = {
  label: 'MOVING PACKAGES',
  title: '세 가지 등급',
  description: '가정이사와 원(투)룸이사는 스탠다드·프리미엄·VVIP 세 등급으로 진행합니다. 등급별 구성을 비교해 보시고, 정확한 구성과 비용은 방문 상담에서 안내받으실 수 있습니다.',
  tiers: [
    { name: 'STANDARD', sub: '스탠다드 수납이사' },
    { name: 'PREMIUM', sub: '프리미엄 수납이사' },
    { name: 'VVIP', sub: 'VVIP 수납이사' },
  ] satisfies PackageTier[],
  rows: [
    { label: '통인 전용 포장자재', values: [true, true, true] },
    { label: '포장이사 · 운송서비스', values: [true, true, true] },
    { label: '정리 · 수납서비스', values: [true, true, '집전체·영역별(별도비용)'] },
    { label: '크리닝 · 탈취살균 서비스', values: [true, true, true] },
    { label: '고급/특수 포장자재', values: [false, '1회용 70%', '1회용 100%'] },
    { label: '전문 패커 배치', values: [false, true, '본사 교육 이수'] },
    { label: '침대 알러지 크리닝', values: [false, '침대 2개', true] },
    { label: '무브제 디렉터 현장관리감독', values: [false, false, true] },
  ] satisfies PackageRow[],
  // 기존 페이지 주석 그대로.
  // TODO: 두 번째 주석(사후 서비스 1회·1개월 이내)이 어느 등급에 적용되는지, 브랜드 약속 '7일 무상 사후 점검'과의 관계 확인 필요
  note: '※ 바닥, 벽면, 코너 보양 작업이 포함됩니다.\n※ 이사 후 가구 재배치 및 기타 사후 서비스를 1회 제공합니다(1개월 이내).',
} as const;

/* ---------- 진행 절차 — 홈 PROCESS 데이터 재사용 ---------- */
export const DELIVERY_PROCESS = {
  label: PROCESS.label,
  title: PROCESS.title,
  description: '견적 신청부터 사후 점검까지, 모든 이사는 같은 네 단계로 진행됩니다.',
  steps: PROCESS.steps.map((s) => ({ title: s.title, desc: s.desc, meta: s.step })) satisfies ProcessStep[],
} as const;
