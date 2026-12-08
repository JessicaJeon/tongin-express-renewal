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
  pageN: (n: number) => `${n}페이지`,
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
