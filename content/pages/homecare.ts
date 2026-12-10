/**
 * /homecare 토탈홈케어 콘텐츠
 * - 정보 구조(6개 서비스 이름, 입주청소 소개·구역·강점 3가지)는 기존 tonginexp.com/homecare 기준 (2026-12-08 확인)
 * - 입주청소만 상세. 나머지 5개는 기존 페이지에 설명이 없어 개요만 두고 TODO
 * - 가격·소요 시간·보증 기간은 쓰지 않음
 * - 이미지: public/images/homecare/ (파일이 없으면 자리표시자)
 */
import { BedDouble, Droplets, HandPlatter, Leaf, Shirt, Users, Wind, Wrench } from 'lucide-react';
import type { FeatureItem } from '@/components/sections/FeatureGrid';
import type { TabItem } from '@/components/sections/TabNav';
import type { ImageSpec } from '@/components/ui/SiteImage';
import { FAMILY_SITES } from '@/lib/company';
import { estimatorHref } from '@/lib/estimate/data';

const hnc = FAMILY_SITES.find((s) => s.name === '통인에이치앤씨')?.url ?? '/';

export const HOMECARE_PAGE = {
  lead: '입주청소와 정리수납부터 매트리스·배관 관리, 새집증후군 케어까지. 새 집에서의 일상이 첫날부터 편안하도록 집 안을 살핍니다.',
  description: '입주청소, 정리수납, 매트리스케어, 배관 세척·누수 탐지, 새집증후군, 홈버틀러. 통인익스프레스 토탈홈케어 서비스를 안내합니다.',
  heroImage: { src: '/images/homecare/hero.jpg', alt: '열린 한옥 나무 대문 너머로 보이는 단정한 한옥 마당과 창호' },
} as const;

export const HOMECARE_TABS: TabItem[] = [
  { label: '입주청소', href: '#cleaning' },
  { label: '정리수납', href: '#organizing' },
  { label: '매트리스케어', href: '#mattress' },
  { label: '배관 세척 · 누수 탐지', href: '#plumbing' },
  { label: '새집증후군', href: '#sick-house' },
  { label: '홈버틀러', href: '#butler' },
];

/* ---------- 입주청소 (상세) ---------- */
export const CLEANING = {
  label: '01 · MOVE-IN CLEANING',
  title: '입주청소, 보이지 않는 곳까지\n깨끗하게 시작합니다',
  body: [
    '새집에는 공사 중 남은 분진과 페인트 자국, 접착제 같은 유해 물질이 남아 있고, 살던 집에는 오래 쌓인 찌든 때와 미세먼지가 있습니다. 입주청소는 이 모두를 걷어 내고 새 생활을 시작하도록 돕는 맞춤형 홈케어입니다.',
    '전문 인력이 친환경 세제와 전문 장비로 공간별 관리를 진행하며, 이사로 입주하시는 가정이라면 이사 일정에 맞춰 함께 계획하실 수 있습니다.',
  ],
  points: ['침실 관리', '거실 관리', '주방 관리', '욕실 관리', '가전 관리'],
  actions: [
    { label: '홈케어 예상 견적 보기', href: estimatorHref('care') },
    { label: '통인에이치앤씨 바로가기', href: hnc, external: true },
  ],
  image: {
    src: '/images/homecare/cleaning.jpg',
    alt: '작업자가 거실 카펫을 진공청소기로 청소하는 모습',
    label: '입주청소 현장 사진',
    ratio: '4/3',
  } satisfies ImageSpec,
} as const;

export const CLEANING_STRENGTHS = {
  label: 'WHY TONG-IN',
  title: '입주청소의 세 가지 기준',
  items: [
    { icon: Users, title: '전문 인력과 기술', desc: '교육받은 전문 인력이 공간과 오염의 종류에 맞는 방법으로 청소합니다.' },
    { icon: Leaf, title: '친환경 시공', desc: '가족이 바로 생활할 공간이기에 친환경 세제를 사용합니다.' },
    // TODO: '1:1:1 시스템'의 정확한 뜻(무엇과 무엇의 1:1:1인지) 담당 부서 확인 — 지금은 이름만 쓰고 뜻은 단정하지 않음
    { icon: HandPlatter, title: '1:1:1 시스템', desc: '통인의 1:1:1 전담 시스템으로 상담부터 마무리까지 책임 있게 진행합니다.' },
  ] satisfies FeatureItem[],
} as const;

/* ---------- 나머지 5개 서비스 (개요) ---------- */
// TODO: 상세 내용 필요 — 정리수납·매트리스케어·배관 세척/누수 탐지·새집증후군·홈버틀러 각각의 범위·절차 (기존 페이지에 설명 없음)
export const OTHER_SERVICES = {
  label: 'MORE HOME CARE',
  title: '새 집을 위한 다섯 가지 케어',
  description: '각 서비스의 범위와 진행 방식은 상담에서 자세히 안내해 드립니다.',
  items: [
    { id: 'organizing', icon: Shirt, eng: '02 · ORGANIZING', title: '정리수납', desc: '새 집의 수납 공간에 맞춰 옷과 살림을 쓰기 편하게 정리합니다.' },
    { id: 'mattress', icon: BedDouble, eng: '03 · MATTRESS CARE', title: '매트리스케어', desc: '매일 몸이 닿는 매트리스의 먼지와 오염을 관리해 위생적인 잠자리를 만듭니다.' },
    { id: 'plumbing', icon: Wrench, eng: '04 · PLUMBING', title: '배관 세척 · 누수 탐지', desc: '보이지 않는 배관 속 오염을 세척하고, 누수 여부를 확인합니다.' },
    { id: 'sick-house', icon: Wind, eng: '05 · SICK HOUSE CARE', title: '새집증후군', desc: '새 마감재에서 나오는 유해 물질로 인한 불편을 줄이도록 실내 환경을 관리합니다.' },
    { id: 'butler', icon: Droplets, eng: '06 · HOME BUTLER', title: '홈버틀러', desc: '입주 이후에도 집 안의 크고 작은 관리를 꾸준히 도와 드립니다.' },
  ] satisfies FeatureItem[],
} as const;
