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
  description: '지역별 가맹점과 협력업체 현황입니다. 지도를 누르면 원본 크기로 크게 보실 수 있습니다.',
  tabsLabel: '가맹점 현황 지역 선택',
  zoom: '지도 크게 보기',
  newTab: '(새 창)',
  applyCta: '가맹 상담 신청',
  /** 지도 이미지 — 원본: 기존 홈페이지 가맹점 소개 배너 (원본 보관 _docs/원본사진/customer/franchisee/) */
  maps: [
    {
      id: 'seoul',
      label: '서울',
      src: '/images/customer/franchisee/seoul.jpg',
      alt: '서울지역 가맹점 현황 지도 — 구별 가맹점 이름과 점주 사진, 송파구·서초구·강남구 등에 여러 지점이 있으며 가맹문의(이사, 홈케어) 070-4554-8604~6',
    },
    {
      id: 'gyeonggi',
      label: '인천·경기',
      src: '/images/customer/franchisee/gyeonggi.jpg',
      alt: '인천경기지역 가맹점 현황 지도 — 인천과 경기 시·군별 가맹점 이름과 점주 사진, 성남·용인·수원 등에 여러 지점이 있으며 가맹문의(이사, 홈케어) 070-4554-8604~6',
    },
    {
      id: 'regional',
      label: '지방',
      src: '/images/customer/franchisee/regional.jpg',
      alt: '지방 가맹점 현황 지도 — 강원·충청·세종·대전·전북·광주·경북·대구·부산·창원·제주 지역 가맹점 이름과 점주 사진, 가맹문의(이사, 홈케어) 070-4554-8604~6',
    },
    {
      id: 'partners',
      label: '협력업체',
      src: '/images/customer/franchisee/partners.jpg',
      alt: '협력업체 현황 지도 — 당진·홍성·서산·예산, 목포, 진주·거제·통영·사천 지역 협력 이사업체, 가맹문의(이사, 홈케어) 070-4554-8604~6',
    },
  ],
  mapSize: { width: 1920, height: 1344 },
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
