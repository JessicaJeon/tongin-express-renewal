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
  description: '평형과 서비스만 고르면 예상 비용을 바로 확인하실 수 있습니다. 상담 접수는 연중무휴로 받습니다.',
  phoneLabel: '전화 상담',
  kakaoLabel: '카카오톡 상담',
} as const;

/** 법적 문서 페이지(/regulation 등) 화면 문구 — 본문은 content/legal/*.md */
export const LEGAL_UI = {
  tocTitle: '목차',
  postedDateLabel: '게시 기준일',
  previousLabel: '이전 버전 보기',
  previousEmpty: '등록된 이전 버전이 없습니다.',
  printLabel: '인쇄',
} as const;

/** 404 — 없는 주소 (app/not-found.tsx) */
export const NOT_FOUND = {
  label: '404 · PAGE NOT FOUND',
  title: '찾으시는 페이지가\n없습니다.',
  description:
    '주소가 바뀌었거나 더 이상 제공하지 않는 페이지입니다. 홈페이지가 새로 단장하면서 일부 게시글 주소가 정리되었습니다. 아래 메뉴에서 원하시는 안내를 찾아보시거나 상담으로 문의해 주십시오.',
  homeLabel: '홈으로 돌아가기',
  linksTitle: '자주 찾으시는 페이지',
  phoneLabel: '대표전화',
  links: ['/company', '/delivery', '/indoor', '/homecare', '/customer/qna', '/customer/contactus'],
} as const;
