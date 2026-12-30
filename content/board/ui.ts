/** 게시판 화면 문구 — 데이터(게시글)는 같은 폴더의 *.json */

export const BOARD_UI = {
  all: '전체',
  important: '중요',
  sampleBadge: '샘플',
  searchLabel: '제목 검색',
  searchPlaceholder: '검색어를 입력해 주세요',
  searchButton: '검색',
  resetSearch: '검색 초기화',
  total: (n: number) => `총 ${n}건`,
  emptyTitle: '조건에 맞는 글이 없습니다',
  emptyDesc: '다른 검색어나 분류를 선택해 보십시오.',
  pagination: '페이지 이동',
  prevPage: '이전 페이지',
  nextPage: '다음 페이지',
  pageSuffix: '페이지',
  prevPost: '이전글',
  nextPost: '다음글',
  noPost: '글이 없습니다',
  toList: '목록으로',
  loading: '목록을 불러오는 중입니다',
} as const;

export const NOTICE_UI = {
  label: 'NOTICE',
  title: '통인익스프레스의 소식을 전해 드립니다',
  categoryLabel: '공지 분류',
} as const;

export const EVENT_UI = {
  label: 'EVENT',
  title: '통인 고객을 위한 혜택',
  tabsLabel: '이벤트 상태',
  tabs: { ongoing: '진행 중', ended: '종료' },
  badge: { ongoing: '진행 중', upcoming: '예정', ended: '종료' },
  period: '이벤트 기간',
  howTo: '참여 방법',
  emptyOngoing: '지금 진행 중인 이벤트가 없습니다',
  emptyEnded: '종료된 이벤트가 없습니다',
  emptyDesc: '새로운 이벤트가 열리면 이곳과 공지사항에서 안내해 드립니다.',
  endedNotice: '종료된 이벤트입니다. 참여해 주신 고객께 감사드립니다.',
} as const;

export const FAQ_UI = {
  label: 'FAQ',
  title: '자주 묻는 질문',
  description: '이사 준비부터 보관, 홈케어까지 고객님들이 자주 물어보시는 내용을 모았습니다.',
  categoryLabel: '질문 분류',
  searchLabel: '질문 검색',
  searchPlaceholder: '궁금한 내용을 입력해 주세요',
  notFoundTitle: '원하시는 답변을 찾지 못하셨나요?',
  notFoundDesc: '전화나 카카오톡으로 문의해 주시면 담당 매니저가 자세히 안내해 드립니다.',
} as const;

export const COMPLIMENT_UI = {
  label: 'REVIEWS',
  title: '고객님이 남겨 주신 이야기',
  description: '이사를 마친 고객님이 직접 남겨 주신 후기입니다. 개인정보 보호를 위해 이름은 일부만 표시합니다.',
  filterLabel: '서비스별 보기',
  more: '후기 더 보기',
  expand: '후기 펼치기',
  collapse: '접기',
  rating: (n: number) => `별점 5점 만점에 ${n}점`,
  empty: '선택한 서비스의 후기가 아직 없습니다.',
  shown: (shown: number, total: number) => `${total}건 중 ${shown}건 표시`,
} as const;

export const FRANCHISEE_UI = {
  label: 'NATIONWIDE NETWORK',
  title: '전국 가맹점 현황',
  description: '지도에서 시·도를 누르면 그 지역 가맹점 목록을 보실 수 있습니다. 전화는 대표번호로 연결되어 담당 지점으로 안내해 드립니다.',
  applyCta: '가맹 상담 신청',
  /** 지도 위 시·도 표시 */
  mapLabel: '시·도별 가맹점 지도',
  badgeLabel: (sido: string, n: number) => (n ? `${sido} 가맹점 ${n}곳 보기` : `${sido} — 등록된 가맹점 없음`),
  /** 목록 */
  listTitle: '지역별 가맹점 목록',
  count: (n: number) => `${n}곳`,
  partner: '협력업체',
  expandAll: '모두 펼치기',
  collapseAll: '모두 접기',
  callLabel: (name: string, tel: string) => `${name} 전화 ${tel}`,
  note: '가맹점 현황은 2026년 12월 기준입니다. 지점 전화는 대표번호로 연결되며 상담원이 담당 지점으로 안내해 드립니다.',
  /** 개발 중에만 — 위치 조정 모드 */
  calibrate: {
    toggle: '위치 조정 모드',
    help: '지도를 클릭하면 이미지 기준 % 좌표가 표시됩니다. content/map-positions.ts 에 붙여 넣으세요.',
    copied: '복사됨',
  },
} as const;

export const BLOG_UI = {
  label: 'TONG-IN JOURNAL',
  title: '이사 준비에 도움이 되는 이야기',
  description: '통인익스프레스 네이버 블로그의 최신 글입니다. 글을 누르면 네이버 블로그에서 전체 내용을 보실 수 있습니다.',
  categoryLabel: '블로그 분류',
  more: '글 더 보기',
  newTab: '(네이버 블로그 새 창)',
  emptyTitle: '블로그 글을 불러오지 못했습니다',
  emptyDesc: '잠시 후 다시 확인해 주시거나, 네이버 블로그에서 직접 보실 수 있습니다.',
  visit: '네이버 블로그 바로가기',
} as const;
