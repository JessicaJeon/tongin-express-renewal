/**
 * 게시판 콘텐츠 타입 — 지금은 content/board/*.json, 나중에 CMS(Notion·Supabase·Sanity 등)로 바꿔도
 * 이 타입만 지키면 화면 코드는 그대로 둔다.
 * 날짜는 모두 'YYYY-MM-DD' 문자열 (시간대 영향 없이 문자열 비교로 정렬·판단).
 */

/** 게시판 이미지 — public 기준 경로. 파일이 없으면 자리표시자 */
export type BoardImage = { src: string; alt: string };

/* ---------- 공지사항 ---------- */
export const NOTICE_CATEGORIES = ['공지', '서비스', '이벤트', '점검'] as const;
export type NoticeCategory = (typeof NOTICE_CATEGORIES)[number];

export type Notice = {
  id: string;
  title: string;
  date: string;
  category: NoticeCategory;
  /** 중요 공지 — 목록 상단 고정 */
  important?: boolean;
  /** 본문 (마크다운) */
  body: string;
  /** 샘플 데이터 표시 */
  sample?: boolean;
};

/* ---------- 이벤트 ---------- */
export type BoardCta = { label: string; href: string; external?: boolean };

export type BoardEvent = {
  id: string;
  title: string;
  /** 카드에 보일 한두 문장 */
  summary: string;
  startDate: string;
  endDate: string;
  thumbnail: BoardImage;
  /** 본문 (마크다운) */
  body: string;
  /** 참여 방법 (순서대로) */
  howTo: string[];
  cta?: BoardCta;
  sample?: boolean;
};

/* ---------- 칭찬합시다 (4-B) ---------- */
export type Compliment = {
  id: string;
  /** 반드시 마스킹된 이름 (예: 김*수) */
  author: string;
  rating: 1 | 2 | 3 | 4 | 5;
  service: string;
  /** 시·도까지만 */
  region: string;
  date: string;
  title: string;
  body: string;
  sample?: boolean;
};

/* ---------- 자주묻는질문 (4-B) ---------- */
export type Faq = {
  id: string;
  category: string;
  q: string;
  a: string;
  /** 답변 확정 여부 — false 면 FAQPage JSON-LD 에서 뺀다 */
  confirmed: boolean;
  /** 답변 아래 링크 (예: 피해보상규정) */
  link?: { label: string; href: string };
};

/* ---------- 가맹점 (4-B) ---------- */
export type Franchisee = {
  id: string;
  name: string;
  /** 17개 시·도 중 하나 */
  sido: string;
  /** 홈 #network 권역 id */
  regionId: string;
  tel: string;
};
