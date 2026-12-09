/**
 * /international 해외이사 콘텐츠
 * - 정보 구조·사실(6대 서비스, 해외이사 세부 항목, 서비스 유형)은 기존 tonginexp.com/international 기준 (2026-12-08 확인)
 * - 문장은 CLAUDE.md 톤으로 새로 작성. 가격·운송 기간·보상 조건은 쓰지 않음
 * - 기존 페이지에 진출 국가·파트너사·인증 정보는 없음 → 수치로 쓰지 않음
 * - 이미지: public/images/international/ (파일이 없으면 자리표시자)
 */
import {
  CalendarCheck,
  FileCheck2,
  Globe2,
  Landmark,
  PackageCheck,
  Palette,
  Plane,
  Route,
  ShieldCheck,
  Ship,
  UserCheck,
  Users,
  Warehouse,
} from 'lucide-react';
import type { FeatureItem } from '@/components/sections/FeatureGrid';
import type { ProcessStep } from '@/components/sections/ProcessSteps';
import type { TabItem } from '@/components/sections/TabNav';
import type { ImageSpec } from '@/components/ui/SiteImage';
import { estimatorHref } from '@/lib/estimate/data';

export const INTERNATIONAL_PAGE = {
  lead: '출국과 귀국, 주재원 발령과 이민까지. 한국의 집에서 해외의 집으로, 삶의 이유가 담긴 짐을 안전하게 옮깁니다.',
  description:
    '해외이사·귀국이사·국제 특송부터 해외 전시·공연 운송, 관공서·외교 이사까지. 통인익스프레스 해외이사 서비스와 진행 방식을 안내합니다.',
  heroImage: { src: '/images/international/hero.jpg', alt: '컨테이너 항만과 화물선, 항공기가 보이는 국제 물류 풍경' },
} as const;

export const INTERNATIONAL_TABS: TabItem[] = [
  { label: '6대 서비스', href: '#services' },
  { label: '해외이사', href: '#overseas' },
  { label: '서비스 유형', href: '#types' },
  { label: '예상 견적', href: '#estimate' },
];

/* ---------- 해외 운송 6대 서비스 ---------- */
export const GLOBAL_SERVICES = {
  label: 'GLOBAL SERVICES',
  title: '해외 운송 6대 서비스',
  description: '가정의 해외이사부터 기관과 기업의 국제 운송까지, 국경을 넘는 이동을 목적에 맞게 준비합니다.',
  items: [
    { icon: Plane, eng: 'OVERSEAS MOVING', title: '해외이사', desc: '출국하는 가정의 살림을 포장부터 통관, 현지 배송까지 한 흐름으로 진행합니다.', link: { label: '자세히', href: '#overseas' } },
    { icon: Palette, eng: 'EXHIBITION · PERFORMANCE', title: '해외전시·공연운송', desc: '전시 작품과 공연 장비처럼 취급에 주의가 필요한 화물을 일정에 맞춰 운송합니다.' },
    { icon: Landmark, eng: 'GOVERNMENT · DIPLOMATIC', title: '관공서·외교이사', desc: '공공기관과 외교 관계자의 이사를 절차와 보안 요건에 맞춰 준비합니다.' },
    { icon: PackageCheck, eng: 'INTERNATIONAL EXPRESS', title: '국제 특송', desc: '급하게 보내야 하는 서류와 소형 화물을 해외로 빠르게 전달합니다.' },
    { icon: Ship, eng: 'IMPORT · EXPORT', title: '수출입 물류', desc: '기업 화물의 수출입 운송과 통관 업무를 함께 지원합니다.' },
    // TODO: 글로벌 네트워크 — 협력 국가·파트너 수 등은 기존 페이지에 없음. 확인 전까지 수치 표기 금지
    { icon: Globe2, eng: 'GLOBAL NETWORK', title: '글로벌 네트워크', desc: '해외 협력사와 연계해 출발지와 도착지 양쪽에서 같은 기준의 서비스를 제공합니다.' },
  ] satisfies FeatureItem[],
} as const;

/* ---------- 01 해외이사 상세 ---------- */
export const OVERSEAS = {
  label: '01 · OVERSEAS MOVING',
  title: '해외이사, 이렇게 준비합니다',
  description: '고객의 상황에 맞는 절차를 세우고, 포장부터 서류와 통관, 현지 설치까지 1:1 전담 매니저가 함께합니다.',
  items: [
    { icon: Users, title: '고객 유형별 맞춤 절차', desc: '이민, 유학, 주재원 발령, 귀국, 외교관 등 상황에 따라 필요한 절차를 따로 설계합니다.' },
    { icon: PackageCheck, title: 'Full-Service 패키지', desc: '포장과 통관, 운송, 현지 설치까지 한 번에 맡기실 수 있습니다.' },
    { icon: Route, title: 'Door to Door · Door to Port', desc: '현지 자택까지 배송하거나 도착 항구까지만 운송하는 방식 중에서 고르실 수 있습니다.' },
    { icon: ShieldCheck, title: '방습·진공 포장', desc: '장기간 해상 운송에도 습기와 충격에 견디도록 방습·진공 포장을 적용합니다.' },
    { icon: FileCheck2, title: '서류·세관 절차 안내', desc: '국가마다 다른 반입 서류와 세관 절차를 미리 확인하고 준비를 돕습니다.' },
    // 기존 페이지 표기: "무료 보관 서비스 — 30일 보관 / CCTV / 보험 보장"
    // TODO: 무료 보관 30일의 적용 조건과 보험 보장 범위 확인 필요 (보상 내용은 추측해서 쓰지 않음)
    { icon: Warehouse, title: '무료 보관 서비스', desc: '출국 일정과 화물 발송 시점이 맞지 않을 때 30일간 보관해 드립니다. CCTV로 관리하며 보험이 적용됩니다.' },
    { icon: UserCheck, title: '1:1 전담 매니저 · 방문 견적', desc: '전담 매니저가 직접 방문해 짐의 양과 포장 방식을 확인하고 견적을 안내합니다.' },
    { icon: CalendarCheck, title: '실시간 응대 · 사전 현장 상담', desc: '진행 중 문의에 바로 응대하고, 원하시는 날짜에 사전 현장 상담을 예약하실 수 있습니다.' },
  ] satisfies FeatureItem[],
} as const;

/* ---------- 서비스 유형 (기존 PROCEDURE) ---------- */
export const TYPES = {
  label: 'SERVICE TYPES',
  title: '세 가지 서비스 유형',
  description: '떠나는 이사와 돌아오는 이사, 그리고 해외로 보내는 짐까지 상황에 맞는 서비스를 안내합니다.',
  steps: [
    { title: '해외이사 서비스', desc: '한국의 자택에서 해외의 새 집까지, 출국하는 가정의 이사를 처음부터 끝까지 진행합니다.', meta: 'OUTBOUND' },
    { title: '귀국이사 서비스', desc: '해외 생활을 마치고 돌아오는 가정의 짐을 현지 포장부터 국내 통관, 자택 배송까지 맡습니다.', meta: 'INBOUND' },
    { title: '국제택배 서비스', desc: '이사 규모가 아닌 짐도 해외로 보내실 수 있으며, 발송 이후 배송 상황을 실시간으로 확인하실 수 있습니다.', meta: 'PARCEL' },
  ] satisfies ProcessStep[],
} as const;

/* ---------- 예상 견적 (홈 견적기 '해외이사' 프리셋) ---------- */
export const ESTIMATE = {
  label: 'ESTIMATE',
  title: '해외이사 예상 견적을\n먼저 확인해 보세요',
  body: [
    '홈의 AI 견적 시뮬레이터에서 해외이사가 선택된 상태로 열립니다. 집의 규모와 옵션을 고르면 예상 범위를 바로 확인하실 수 있습니다.',
    '국가와 운송 방식에 따라 비용이 달라지므로, 정확한 견적은 전담 매니저의 방문 상담에서 안내해 드립니다.',
  ],
  actions: [{ label: '해외이사 예상 견적 보기', href: estimatorHref('overseas') }],
  image: {
    src: '/images/international/estimate.jpg',
    alt: '사무실에서 직원들이 이삿짐 상자를 옮기는 모습',
    label: '해외이사 방문 상담 사진',
    ratio: '4/3',
  } satisfies ImageSpec,
} as const;
