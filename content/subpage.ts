/**
 * 서브페이지 공통 문구 — 준비 중 안내 · 하단 상담 CTA · 부동산서비스 안내
 * 3단계에서 각 페이지 내용이 채워지면 COMING_SOON 은 해당 페이지에서 빠진다.
 */

export const COMING_SOON = {
  label: 'COMING SOON',
  title: '콘텐츠를 준비하고 있습니다',
  description:
    '더 정확하고 충실한 안내를 위해 페이지를 새로 단장하고 있습니다. 그동안 궁금하신 점은 전화나 카카오톡으로 문의해 주시면 전담 상담사가 바로 안내해 드립니다.',
  homeLabel: '홈으로 돌아가기',
} as const;

export const PAGE_CTA = {
  label: 'CONSULTATION',
  title: '이사 일정이 정해지셨다면,\n지금 견적부터 확인해 보십시오.',
  description: '평형과 서비스만 고르면 예상 비용을 바로 확인하실 수 있습니다. 상담은 연중무휴로 운영합니다.',
  phoneLabel: '전화 상담',
  kakaoLabel: '카카오톡 상담',
} as const;

/** /land — 부동산 서비스는 통인부동산중개네트워크(tonginland.com)에서 운영 */
export const LAND = {
  label: 'TONG-IN LAND',
  title: '이사 전, 집을 찾는 일부터\n통인이 함께합니다.',
  description:
    '부동산 중개 서비스는 통인그룹의 통인부동산중개네트워크에서 운영합니다. 매물 상담부터 계약, 입주 이사까지 한 흐름으로 연결해 드립니다.',
  points: [
    '통인그룹 부동산 중개 네트워크 연계',
    '계약 이후 입주 이사 일정까지 한 번에 상담',
    '이사 서비스와 연계한 맞춤 안내',
  ],
  // 외부 사이트 주소는 lib/company.ts 의 FAMILY_SITES 에서 가져온다
  siteName: '통인부동산중개네트워크',
  buttonLabel: '통인부동산중개네트워크 바로가기',
} as const;

/** 법적 문서 페이지(/regulation 등) 화면 문구 — 본문은 content/legal/*.md */
export const LEGAL_UI = {
  tocTitle: '목차',
  postedDateLabel: '게시 기준일',
  previousLabel: '이전 버전 보기',
  previousEmpty: '등록된 이전 버전이 없습니다.',
  printLabel: '인쇄',
} as const;
