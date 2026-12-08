/**
 * 보관이사 공통 콘텐츠 — /indoor · /outdoor 가 함께 사용
 * - 기존 실내·실외창고 페이지는 대부분 이미지라 정보 구조는 이미지 alt·FAQ 질문 기준 (2026-12-08 확인)
 * - 보상·기간·요금은 추측해서 쓰지 않는다. 확정되지 않은 내용은 "상담 시 안내"로만 표현
 */
import type { FaqItem } from '@/components/sections/FaqAccordion';
import type { ProcessStep } from '@/components/sections/ProcessSteps';
import type { TabItem } from '@/components/sections/TabNav';

/** 실내 ↔ 실외 전환 탭 (페이지 링크) */
export const STORAGE_TABS: TabItem[] = [
  { label: '실내창고', href: '/indoor' },
  { label: '실외창고', href: '/outdoor' },
];

/* ---------- 보관이사 진행 절차 ---------- */
export const STORAGE_PROCESS = {
  label: 'HOW IT WORKS',
  title: '보관이사는 이렇게 진행됩니다',
  description: '맡기실 때부터 다시 받으실 때까지, 같은 전담팀이 살림의 상태를 책임집니다.',
  // TODO: 보관이사 실제 업무 절차와 단계 명칭 담당 부서 확인
  steps: [
    { title: '상담 · 방문 견적', desc: '보관할 짐의 양과 기간, 보관 방식을 확인하고 적합한 창고를 안내합니다.' },
    { title: '포장 · 반출', desc: '정품 포장재로 꼼꼼히 포장한 뒤 전용 차량으로 창고까지 운송합니다.' },
    { title: '입고 · 보관', desc: '고객별로 구분된 공간에 입고하고 보관 기간 동안 관리합니다.' },
    { title: '출고 · 새 집 배송', desc: '원하시는 날짜에 출고해 새 집까지 옮기고 배치를 마무리합니다.' },
  ] satisfies ProcessStep[],
} as const;

/* ---------- 자주 묻는 질문 — 질문은 기존 실내창고 페이지 그대로, 답변은 초안 ---------- */
// TODO: 담당 부서 확인 — 아래 답변 5개는 모두 초안. 확정 전까지 FAQ JSON-LD 를 끈다 (jsonLd={false})
export const STORAGE_FAQ = {
  label: 'FAQ',
  title: '자주 묻는 질문',
  description: '보관 조건과 비용은 짐의 양과 기간에 따라 달라지므로 상담에서 자세히 안내해 드립니다.',
  items: [
    {
      q: '어떤 물품까지 보관이 가능한가요?',
      a: '가구와 가전, 의류, 서적 등 일반 가정의 살림을 보관합니다. 보관이 제한되는 품목은 상담 때 미리 안내해 드립니다.',
    },
    {
      q: '가구나 가전도 안전하게 보관되나요?',
      a: '전용 포장재로 포장한 뒤 고객별로 구분된 공간에 보관합니다. 품목에 맞는 보관 방식은 방문 상담에서 함께 정합니다.',
    },
    {
      q: '보관 중 물품에 문제가 생기면 보상되나요?',
      a: '보관 중 문제가 생긴 경우의 처리 기준은 피해보상규정과 보관 계약 내용을 따릅니다. 자세한 내용은 계약 전에 안내해 드립니다.',
    },
    {
      q: '단기 보관도 가능한가요? (하루·일주일 단위)',
      a: '보관 가능한 최소 기간과 단위는 창고 상황과 짐의 양에 따라 달라 상담 때 안내해 드립니다.',
    },
    {
      q: '계약 후 이용 연장은 어떻게 하나요?',
      a: '계약 기간이 끝나기 전에 담당 매니저나 대표번호로 요청하시면 연장 절차를 안내해 드립니다.',
    },
  ] satisfies FaqItem[],
} as const;
