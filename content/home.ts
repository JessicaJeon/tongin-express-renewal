/**
 * 홈 문구 · 목록 데이터 — 원본: _legacy/index.html <main>
 * 문구 수정은 이 파일에서. 컴포넌트(components/home/*)는 렌더링만 한다.
 * ※ hero 목업의 주문번호·인력·경로 등은 시연용 예시 값 (실데이터 아님). 후기 카드·별점만 실제 칭찬합시다 후기(HERO_MOCK.review)
 */
import {
  Award,
  Building2,
  CalendarCheck,
  Home,
  MapPin,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Warehouse,
  type LucideIcon,
} from 'lucide-react';
import type { ServiceModalKey } from '@/lib/estimate/data';

/* ---------- 2. HERO ---------- */
export const HERO = {
  eyebrow: 'TONG-IN EXPRESS · SINCE 1924',
  eyebrowSub: '(100 YEARS OF TRUST)',
  titleLines: ['한 번의 의뢰,', '완벽한 이사.'],
  titleAccent: '프리미엄을 위한 프리미엄',
  /** 강조 단어(strong)는 highlight 로 분리 */
  sub: {
    line1: '1924년부터 한 길. 포장·운송·배치·7일 무상 사후관리까지',
    before: '단 하나의 ',
    highlight: '베테랑 전담팀',
    after: '이 끝까지 책임집니다.',
  },
  primaryCta: { label: 'AI 스마트 견적 시작하기', href: '/#estimator' },
  secondaryCta: { label: '서비스 둘러보기', href: '/#services' },
  trust: [
    { icon: Award, label: '한국 최초 포장이사' },
    { icon: ShieldCheck, label: '이사화물 배상 책임보험' },
    { icon: MapPin, label: '전국 17개 시·도' },
  ] satisfies { icon: LucideIcon; label: string }[],
  watermark: '1924',
} as const;

/** hero 우측 '통인 스마트 이사 관제' 목업 (시연용 예시) */
export const HERO_MOCK = {
  title: '통인 스마트 이사 관제',
  orderNo: 'Order #TI-20261211-084',
  /** 실제 칭찬합시다 후기 1건 (content/board/compliments.json 의 id) — 누르면 해당 후기로 이동 */
  review: {
    complimentId: 'c-1890',
    role: '칭찬합시다 · 실제 고객 후기',
    customerSuffix: '고객',
    dateLabel: '이사일',
    href: '/customer/compliment',
    linkHint: '칭찬합시다에서 후기 전문 보기',
  },
  score: { label: '고객 별점', max: '/5' },
  crew: { label: '투입 인력', value: '6', unit: '명', detail: '패커4 · 주방1 · 팀장1' },
  route: { from: '서초구 반포동', to: '성남시 분당구', distance: '23.4km' },
  progress: [
    { label: '포장', done: true },
    { label: '운송 중', done: true },
    { label: '배치', done: false },
    { label: '사후점검', done: false },
  ],
  badges: [
    { icon: UserCheck, label: '전담 팀장 배정 완료' },
    { icon: PackageCheck, label: '특수 포장재 100% 정품' },
    { icon: CalendarCheck, label: '7일 무상 사후점검' },
  ] satisfies { icon: LucideIcon; label: string }[],
  floatCrew: { label: '투입 인력', value: '패커 4 · 주방이모 1 · 팀장 1' },
  floatInsurance: { label: '파손·분실', value: '책임보험 100% 보장' },
} as const;

/* ---------- 3. BY THE NUMBERS ---------- */
export const ABOUT = {
  label: 'BY THE NUMBERS',
  titleLines: ['숫자로 증명하는', '한 세기의 신뢰'],
  description:
    '1924년 서울 통인동에서 시작된 한 길. 세대를 넘어 이어진 고객의 신뢰가 오늘의 통인익스프레스를 만들었습니다.',
} as const;

export type Stat = {
  /** 카운트업 목표값 */
  to: number;
  /** 숫자 뒤 단위 (예: +, 개, 일, 일 무상) */
  unit: string;
  /** '+' 처럼 브론즈 색 기호인지 */
  unitAccent?: boolean;
  caption: string;
  /** 설명 두 줄 */
  lines: [string, string];
};

export const STATS: Stat[] = [
  { to: 100, unit: '+', unitAccent: true, caption: 'YEARS', lines: ['1924년 창립 이래', '한 길의 신뢰'] },
  { to: 17, unit: '개', caption: '시·도', lines: ['전국 직영·가맹', '네트워크 커버리지'] },
  { to: 365, unit: '일', caption: 'ALL YEAR', lines: ['연중무휴', '상담 접수 운영'] },
  { to: 7, unit: '일 무상', caption: 'AFTER CARE', lines: ['이사 완료 후', '사후 점검 책임 케어'] },
];

/* ---------- 4. OUR SERVICES ---------- */
export const SERVICES_SECTION = {
  label: 'OUR SERVICES',
  titleLines: ['삶의 모든 이동에,', '통인의 기준을'],
  description: '가정부터 기업, 보관과 홈케어까지. 100년의 노하우를 네 가지 프리미엄 서비스로 정제했습니다.',
} as const;

export type ServiceCard = {
  seal: string;
  icon: LucideIcon;
  eng: string;
  title: string;
  desc: string;
  modal: ServiceModalKey;
  /** 다크 카드 (토탈홈케어) */
  dark?: boolean;
};

export const SERVICE_CARDS: ServiceCard[] = [
  {
    seal: '壹', icon: Home, eng: 'FAMILY MOVING', title: '가정이사', modal: 'family',
    desc: '베테랑 전담팀의 프리미엄 포장이사. 소중한 살림과 가구를 맞춤 보호하고 새 집에 정리정돈까지.',
  },
  {
    seal: '貳', icon: Building2, eng: 'OFFICE MOVING', title: '기업이사', modal: 'office',
    desc: '업무 공백 없는 사무실·법인 이전. 주말·야간 작업, IT 서버와 보안 문서까지 동선을 설계합니다.',
  },
  {
    seal: '參', icon: Warehouse, eng: 'STORAGE MOVING', title: '보관이사', modal: 'storage',
    desc: '항온·항습 실내창고와 대형 실외창고. 입주 일정이 엇갈려도 살림은 안심하고 맡기세요.',
  },
  {
    seal: '肆', icon: Sparkles, eng: 'TOTAL HOME CARE', title: '토탈홈케어', modal: 'care', dark: true,
    desc: '입주 청소, 전문 정리수납, 가구 재배치까지. 이사 다음 날부터 일상이 바로 시작됩니다.',
  },
];

/* ---------- 5. AI SMART ESTIMATOR ---------- */
export const ESTIMATOR = {
  label: 'AI SMART ESTIMATOR',
  title: 'AI 스마트 간편 견적 시뮬레이터',
  description: '세 번의 클릭으로 투입 인력, 작업 시간, 예상 견적을 바로 확인하세요.',
  reset: '초기화',
  steps: { service: '서비스 유형', size: '평형 / 규모', options: '추가 케어 옵션' },
  officeSizeHint: '기업이사는 인원 기준으로 표시됩니다',
  multiHint: '복수 선택 가능',
  result: {
    live: '실시간 AI 분석 결과',
    package: '추천 패키지',
    price: '예상 견적 범위',
    vat: '(VAT 별도)',
    /** 고정 안내 (6-A) — 가격은 규칙 기반 계산이며 AI 가 만들지 않음 */
    estimateNote: '예상 금액이며 방문 견적 후 확정됩니다.',
    crew: '추천 투입 인력',
    time: '예상 작업 시간',
    truck: '추천 차량',
    apply: '이 조건으로 1분 견적 신청하기',
  },
} as const;

/* ---------- 6. HOW IT WORKS & NETWORK ---------- */
export const PROCESS = {
  label: 'HOW IT WORKS',
  title: '단 네 걸음이면 충분합니다',
  steps: [
    { seal: '壹', step: 'STEP 01', title: '온라인 견적 1분 신청', desc: 'AI 시뮬레이터로 조건을 고르고 연락처만 남기면 끝.' },
    { seal: '貳', step: 'STEP 02', title: '전문가 무료 방문 상담', desc: '전담 매니저가 직접 방문해 짐량과 동선을 정밀 진단.' },
    { seal: '參', step: 'STEP 03', title: '베테랑 팀 안전 운송', desc: '정품 특수 포장재와 무진동 차량으로 안전하게.' },
    { seal: '肆', step: 'STEP 04', title: '7일 무상 사후 케어', desc: '이사 후 7일간 설치·배치 불편 사항을 무상 점검.' },
  ],
} as const;

export const NETWORK = {
  label: 'NATIONWIDE NETWORK',
  titleLines: ['전국 17개 시·도,', '어디서나 같은 통인의 품질'],
  description: '권역을 선택하면 그 지역의 통인익스프레스 가맹점을 확인할 수 있습니다. 상담은 대표번호 한 곳에서 지역 가맹점으로 연결해 드립니다.',
  regionsLabel: '권역 선택',
  regionSuffix: '권역',
  coverLabel: '담당 지역',
  listLabel: '가맹점',
  count: (branches: number, partners: number) => `가맹점 ${branches}곳${partners ? ` · 협력업체 ${partners}곳` : ''}`,
  partnerBadge: '협력',
  partnerTitle: '협력업체',
  phoneLabel: '지역 상담 연결',
  mapLink: { label: '지역별 가맹점 지도 보기', href: '/customer/franchisee' },
  note: '가맹점 현황은 2026년 12월 기준입니다. 담당 가맹점은 이사 지역과 일정에 따라 배정됩니다.',
} as const;

/* ---------- 6-1. 블로그 최신 글 (네이버 블로그 RSS) ---------- */
export const BLOG = {
  label: 'TONG-IN JOURNAL',
  title: '통인의 이사 이야기',
  description: '이사 준비 팁과 지역별 현장 이야기를 네이버 블로그에서 전해 드립니다.',
  more: '블로그 전체 보기',
} as const;

/* ---------- 7. READY TO MOVE (신청 폼) ---------- */
export const APPLY = {
  label: 'READY TO MOVE',
  titleLines: ['이사의 시작,', '1분이면 충분합니다'],
  description: '간단한 정보만 남겨주시면 지역 전담 매니저가 배정되어 무료 방문 상담 일정을 안내해 드립니다.',
  contacts: { phoneLabel: '대표전화 (24시간 접수)', emailLabel: '이메일 문의' },
  steps: ['이사 정보', '연락처', '완료'],
  prefillTitle: 'AI 시뮬레이터 조건이 함께 접수됩니다',
  prefillRemove: '함께 보내지 않기',
  fields: {
    from: { label: '출발지 주소', placeholder: '예) 서울시 서초구 반포동' },
    to: { label: '도착지 주소', placeholder: '예) 경기도 성남시 분당구' },
    service: { label: '서비스 유형', placeholder: '선택해 주세요' },
    date: { label: '희망 일자' },
    name: { label: '신청자 성함', placeholder: '홍길동' },
    phone: { label: '연락처', placeholder: '010-0000-0000' },
    memo: { label: '추가 요청사항', placeholder: '피아노·대형 가전 유무, 엘리베이터 사용 여부 등을 알려주세요.' },
    agree: '[필수] 견적 상담을 위한 개인정보 수집·이용에 동의합니다.',
  },
  errors: {
    required: '필수 항목(*)을 모두 입력해 주세요.',
    name: '성함을 입력해 주세요.',
    phone: '올바른 연락처를 입력해 주세요.',
    agree: '개인정보 수집·이용에 동의해 주세요.',
  },
  buttons: { next: '다음', back: '이전', submit: '견적 신청 완료', restart: '새 견적 신청하기' },
  done: {
    title: '견적 신청이 접수되었습니다',
    thanks: '님, 통인익스프레스를 선택해 주셔서 감사합니다.',
    receiptLabel: '접수번호',
    contactBefore: '전담 매니저 배정 후 ',
    contactAfter: ' 번호로 신속히 연락드리겠습니다.',
    summaryLabels: { service: '서비스', date: '희망 일자', from: '출발지', to: '도착지', phone: '연락처', estimate: '예상 견적' },
  },
} as const;
