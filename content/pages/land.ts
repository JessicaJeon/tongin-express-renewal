/**
 * /land 부동산서비스 콘텐츠
 * - 정보 구조(서비스 개요·차별점, 주요 서비스 범위 8가지)는 기존 tonginexp.com/land 기준 (2026-12-08 확인)
 * - 기존 '고객 혜택 안내'·'브랜드 신뢰도' 탭은 내용이 비어 있음 → 할인·수수료 등 혜택 수치는 쓰지 않음
 * - 외부 사이트 주소는 lib/company.ts 의 FAMILY_SITES 에서 가져온다
 */
import { Building, CalendarCheck, FileSignature, Home, KeyRound, Landmark, LockKeyhole, MessagesSquare, Route, ShieldCheck, UserCheck } from 'lucide-react';
import type { FeatureItem } from '@/components/sections/FeatureGrid';
import type { ImageSpec } from '@/components/ui/SiteImage';
import { FAMILY_SITES } from '@/lib/company';

const landSite = FAMILY_SITES.find((s) => s.name === '통인부동산중개네트워크')?.url ?? '/';

export const LAND_PAGE = {
  lead: '집을 찾는 일부터 이사까지. 통인익스프레스가 직접 운영하는 부동산 중개 서비스로 새 집으로 가는 길을 한 번에 준비합니다.',
  description: '통인 소속 공인중개사가 매물 검증부터 계약, 이사까지 한 흐름으로 돕는 통인익스프레스 부동산 컨시어지 서비스를 안내합니다.',
} as const;

/* ---------- 서비스 개요 (IntroSplit) ---------- */
export const LAND_INTRO = {
  label: 'REAL ESTATE CONCIERGE',
  title: '집도, 이사도\n한 곳에서 책임집니다',
  body: [
    '통인 부동산 서비스는 통인이 직접 고용한 공인중개사가 운영하는 전속 중개 서비스입니다. 매물을 검증하는 단계부터 계약, 그리고 이사까지 한 흐름으로 이어집니다.',
    '중개는 통인부동산중개네트워크에서 진행하며, 계약이 끝나면 통인익스프레스의 이사 서비스로 자연스럽게 연결됩니다.',
  ],
  points: ['위탁이 아닌 자사 소속 공인중개사', '이사 전문 기업과 연계한 빠르고 안정적인 이전', '고객 후기를 바탕으로 설계한 중개 절차'],
  actions: [{ label: '통인부동산중개네트워크 바로가기', href: landSite, external: true }],
  image: {
    src: '/images/land/intro.jpg',
    alt: '노트북 화면 위로 매물·계약·가격 아이콘이 떠 있는 부동산 서비스 이미지',
    label: '부동산 상담 사진',
    ratio: '4/3',
  } satisfies ImageSpec,
} as const;

/* ---------- 이사 연계 혜택 ---------- */
// TODO: 기존 '고객 혜택 안내' 탭이 비어 있음 — 중개 수수료·이사 할인 등 실제 혜택이 확정되면 추가 (수치 추측 금지)
export const LAND_BENEFITS = {
  label: 'WITH TONG-IN MOVING',
  title: '이사와 이어지기에 달라지는 점',
  items: [
    { icon: Route, title: '한 창구의 원스톱 진행', desc: '집을 구하는 상담과 이사 상담을 따로 하지 않아도 됩니다.' },
    { icon: CalendarCheck, title: '계약과 이사 일정의 연계', desc: '잔금일과 입주일에 맞춰 이사 일정을 미리 함께 계획합니다.' },
    { icon: UserCheck, title: '소속 중개사의 책임 중개', desc: '통인 소속 공인중개사가 계약의 처음부터 끝까지 맡습니다.' },
  ] satisfies FeatureItem[],
} as const;

/* ---------- 주요 서비스 범위 (기존 8개 항목) ---------- */
export const LAND_SCOPE = {
  label: 'SERVICE SCOPE',
  title: '주요 서비스 범위',
  items: [
    { icon: LockKeyhole, title: '문서 보안과 신뢰', desc: '계약 관련 문서를 안전하게 관리합니다.' },
    { icon: FileSignature, title: '임대차·매매 계약서 작성', desc: '임대차와 매매 계약서 작성을 공인중개사가 진행합니다.' },
    { icon: KeyRound, title: '임대용 부동산 관리·렌트', desc: '임대용 부동산의 관리와 렌트 서비스를 안내합니다.' },
    { icon: ShieldCheck, title: '안전 보장·주택 보험', desc: '거래 안전과 관련한 주택 보험 서비스를 안내합니다.' },
    { icon: Landmark, title: '대출·자금 조달·수익성 정보', desc: '대출과 자금 계획, 수익성에 관한 정보를 제공합니다.' },
    { icon: Building, title: '개인정보 보호·출입 보안 연계', desc: '개인정보 보호와 출입 보안 시스템 연계를 지원합니다.' },
    { icon: Home, title: '매물 부동산 정보', desc: '검증한 매물 정보를 제공합니다.' },
    { icon: MessagesSquare, title: '공인중개사 전문 상담', desc: '공인중개사가 직접 상담합니다.' },
  ] satisfies FeatureItem[],
} as const;
