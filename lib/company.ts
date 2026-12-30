/**
 * 회사 고정 정보 — CLAUDE.md 4장. 회사 정보는 이 파일에서만 관리한다.
 */

export const COMPANY = {
  name: '(주)통인익스프레스',
  brandKo: '통인익스프레스',
  brandEn: 'TONG-IN EXPRESS',
  /** 대표 도메인 — metadataBase · sitemap · robots · JSON-LD 가 함께 쓴다 */
  url: 'https://www.tonginexp.com',
  since: 1924,
  tagline: 'Since 1924',
  slogan: '100년의 신뢰, 한국 최초 포장이사 — 프리미엄을 위한 프리미엄',
  ceo: '고국종',
  bizNo: '307-81-43194',
  address: '서울특별시 서초구 마방로 48, 통인빌딩 5층',
  /** 구조화 데이터(JSON-LD)용 주소 나눔 — address 와 같은 내용 */
  addressParts: { region: '서울특별시', locality: '서초구', street: '마방로 48, 통인빌딩 5층', country: 'KR' },
  phone: '1899-0123',
  phoneHref: 'tel:18990123',
  email: 'cs@tonginexp.com',
  emailHref: 'mailto:cs@tonginexp.com',
  kakao: 'https://pf.kakao.com/_xkhIxfj',
  /** 상담원 전화 응대 시간 (2026-12 확정: 월~금, 공휴일 제외) — 전화 팝오버 · 푸터 · 챗봇 지식 */
  agentHours: '평일 09:00~18:00 (공휴일 제외)',
  /** 상담원 응대 시간 밖 — 대표번호로 AI 상담사가 전화 접수 */
  afterHours: '그 밖의 시간에는 AI 상담사가 전화로 접수합니다',
  /** 회사소개 '운영시간' 칸 (위 두 값의 요약) */
  officeHours: '상담원 평일 09:00~18:00 · 그 밖의 시간 AI 상담사 접수',
  /** 카카오맵 주소 검색 링크 (본사) — 지도 좌표 확정 전까지 주소 검색으로 연결 */
  mapUrl: `https://map.kakao.com/link/search/${encodeURIComponent('서울특별시 서초구 마방로 48')}`,
  copyright: '© 2026 (주)통인익스프레스. All rights reserved.',
} as const;

/** 가맹 문의 전용 번호 (기존 홈페이지 가맹점 현황 지도 기준: 070-4554-8604~6) — TODO: 담당 부서 번호 최종 확인 */
export const FRANCHISE_CONTACT = {
  label: '가맹 문의 (이사 · 홈케어)',
  phone: '070-4554-8604',
  display: '070-4554-8604~6',
} as const;

/** tel: 주소 → 표시용 번호 (대표번호면 하이픈 표기, 그 밖에는 숫자 그대로) */
export function phoneFromHref(href: string): string {
  return href === COMPANY.phoneHref ? COMPANY.phone : href.replace(/^tel:/, '');
}

/** 보관 센터 — 기존 tonginexp.com/outdoor '찾아오시는 길' 기준 (2026-12-08 확인) */
export const WAREHOUSES = {
  outdoor: {
    name: '하남 실외창고',
    address: '경기도 하남시 광암동 263-3',
    mapUrl: `https://map.kakao.com/link/search/${encodeURIComponent('경기도 하남시 광암동 263-3')}`,
  },
  // TODO: 실내창고 위치는 기존 페이지에 없음 — 확인되면 추가
} as const;

export type FamilySite = { name: string; url: string };

/** 패밀리사이트 — 새 탭 + rel="noopener"로 연다 */
export const FAMILY_SITES: readonly FamilySite[] = [
  { name: '통인에이치앤씨', url: 'https://www.tonginhnc.com/' },
  { name: '통인엔딩컨시어지', url: 'https://tonginending.com/' },
  { name: '통인부동산중개네트워크', url: 'https://tonginland.com/' },
  { name: '무브제', url: 'https://movjet.com/' },
  { name: '통인익스프레스 가맹', url: 'https://tonginpartners.com/' },
  { name: '통인익스프레스 기업이전', url: 'https://tonginbiz.com/' },
];

export type SocialId = 'instagram' | 'youtube' | 'naverBlog';
export type SocialLink = { id: SocialId; label: string; url: string };

/** SNS — 기존 tonginexp.com 푸터 기준 (2026-12-08 확인) */
export const SOCIAL_LINKS: readonly SocialLink[] = [
  { id: 'instagram', label: '인스타그램', url: 'https://www.instagram.com/tonginexp_official' },
  { id: 'youtube', label: '유튜브', url: 'https://www.youtube.com/@tonginexpress345' },
  // 2026-12-08 확정: tonginhome
  { id: 'naverBlog', label: '네이버 블로그', url: 'https://blog.naver.com/tonginhome' },
];

/**
 * 푸터 정책 링크
 * - 개인정보처리방침은 별도 경로(/privacy). 기존 사이트는 /regulation(피해보상규정)으로 연결돼 있었음
 * - 이용약관: 기존 사이트에 없음 (필요 시 추가)
 */
export const POLICY_LINKS = [
  { label: '개인정보처리방침', href: '/privacy', emphasis: true },
  { label: '피해보상규정', href: '/regulation' },
] as const;
