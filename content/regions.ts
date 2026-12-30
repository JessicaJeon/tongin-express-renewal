/**
 * 전국 권역 · 가맹점 — 한 곳에서 관리하고 홈 #network 가 쓴다.
 * - BRANCHES: 가맹점·협력업체 한 곳씩 (지역 · 17개 시·도 · 홈 권역 id)
 * - REGIONS: 홈 권역 안내 — 권역별 목록은 BRANCHES 에서 만든다
 *
 * 출처: 기존 홈페이지 가맹점 현황 지도 4장 (public/images/customer/franchisee/*.jpg, 2026-12 기준)
 * 점주 성함·사진은 개인정보라 옮기지 않고 지점 이름만 쓴다. 지도가 바뀌면 이 목록도 함께 고친다.
 * 해외사업부·미니이사(103·105호점)는 지역 지점이 아니라서 제외.
 * 지점별 전화번호(tel)는 확인 전까지 비워 두고 대표번호로 연결한다 — 받으면 해당 지점에 tel 만 채우면 된다. (TODO)
 */
import { COMPANY } from '@/lib/company';

/** 17개 시·도 (표기 순서 = 필터 순서) */
export const SIDO = [
  '서울', '부산', '대구', '인천', '광주', '대전', '울산', '세종', '경기',
  '강원', '충북', '충남', '전북', '전남', '경북', '경남', '제주',
] as const;
export type Sido = (typeof SIDO)[number];

/** 권역 순서 (가맹점 목록 표시 순서) — 수도권 → 강원 → 충청 → 호남 → 영남 → 제주 */
export const SIDO_BY_REGION: readonly Sido[] = [
  '서울', '인천', '경기', '강원', '대전', '세종', '충북', '충남',
  '광주', '전북', '전남', '대구', '경북', '부산', '울산', '경남', '제주',
];

export type RegionId = 'seoul' | 'incheon' | 'gyeonggi' | 'gangwon' | 'chung' | 'jeolla' | 'daegu' | 'busan' | 'jeju';

export type Branch = {
  /** 지점 이름 (지도 표기 그대로) */
  name: string;
  /** 지도에 묶인 지역 (구·시·군) */
  area: string;
  sido: Sido;
  regionId: RegionId;
  /** 협력업체 (가맹점이 아닌 협력 이사업체) */
  partner?: boolean;
  /** 지점 전화 — 없으면 대표번호 */
  tel?: string;
};

/** 지점 전화번호 — 등록 전에는 대표번호 */
export const branchTel = (b: Branch) => b.tel ?? COMPANY.phone;

/** 시·도별 지점 (협력업체 포함, BRANCHES 순서 유지) */
export const branchesBySido = (sido: Sido) => BRANCHES.filter((b) => b.sido === sido);

/** [지역, 지점 이름…] 묶음을 Branch 로 펼친다 */
const group = (sido: Sido, regionId: RegionId, rows: readonly (readonly [string, ...string[]])[], partner = false): Branch[] =>
  rows.flatMap(([area, ...names]) => names.map((name) => ({ name, area, sido, regionId, ...(partner ? { partner } : {}) })));

export const BRANCHES: readonly Branch[] = [
  /* 서울 */
  ...group('서울', 'seoul', [
    ['강남구', 'VIP점', '강남1호점', '개포점', '대치점', '도곡점', '논현신사점', '강남삼성점', '압구정점', '강남일원점', '강남청담점', '역삼점', '강남자곡점'],
    ['서초구', '신반포점', '서초양재점', '서초점', '서초우면점', '구반포점', '잠원점', '방배점', '서초내곡점'],
    ['송파구', '송파가락점', '문정특수점', '거여마천점', '송파석촌점', '잠실A점', '송파점', '송파풍납점', '송파신천점', '송파방이점'],
    ['강동구', '강동점'],
    ['광진구', '광진광장점'],
    ['성동구', '성동점'],
    ['중구', '중구명동점'],
    ['용산구', '용산점'],
    ['마포구', '마포점'],
    ['은평구', '진관점'],
    ['강북구', '강북미아점'],
    ['성북구', '성북길음점'],
    ['도봉구', '방학점'],
    ['노원구', '노원상계점'],
    ['강서구', '마곡점'],
    ['양천구', '목동점'],
    ['영등포구', '영등포점'],
    ['동작구', '동작점'],
  ]),
  /* 인천 */
  ...group('인천', 'incheon', [['인천', '인천송도점', '인천서구점', '백령연평점']]),
  /* 경기 */
  ...group('경기', 'gyeonggi', [
    ['성남', '분당이매점', '분당수내점', '분당야탑점', '분당서현점', '분당구미점', '정자점', '서판교점', '동판교점', '위례점', '성남특수점', '스토리지1호점'],
    ['용인', '용인상현점', '죽전보정점', '수지동천점'],
    ['수원', '수원점', '수원권선점', '광교점'],
    ['동탄', '서동탄점', '신동탄점'],
    ['오산', '오산점'],
    ['평택', '평택점'],
    ['안양', '안양점'],
    ['과천', '과천점'],
    ['부천', '부천중동점'],
    ['김포', '김포점'],
    ['고양', '일산동구점', '고양덕양점'],
    ['파주', '파주점'],
    ['양주', '경기양주점'],
    ['의정부', '의정부점'],
    ['남양주', '남양주점'],
    ['구리', '경기구리점', '스토리지3호점'],
    ['하남', '하남점', '하남특수점'],
    ['광주', '광주점'],
    ['이천', '이천점'],
  ]),
  /* 강원 */
  ...group('강원', 'gangwon', [['춘천', '춘천점'], ['원주', '강원원주점']]),
  /* 대전·세종·충청 */
  ...group('대전', 'chung', [['대전', '대전유성점', '대전둔산점']]),
  ...group('세종', 'chung', [['세종', '세종점']]),
  ...group('충북', 'chung', [['청주', '청주청원점'], ['충주', '충주점']]),
  ...group('충남', 'chung', [['천안', '천안점'], ['아산', '아산점']]),
  ...group('충남', 'chung', [['당진·홍성·서산·예산', '개미익스프레스']], true),
  /* 광주·전라 */
  ...group('광주', 'jeolla', [['광주', '광주광산점']]),
  ...group('전북', 'jeolla', [['전주', '전주덕진점']]),
  ...group('전남', 'jeolla', [['목포', 'OK이사이사']], true),
  /* 대구·경북 */
  ...group('대구', 'daegu', [['대구', '대구수성점', '대구달서점']]),
  ...group('경북', 'daegu', [['포항·경주', '포항경주점']]),
  /* 부산·경남 */
  ...group('부산', 'busan', [['부산', '부산동래점', '부산해운대A점']]),
  ...group('경남', 'busan', [['창원', '창원점']]),
  ...group('경남', 'busan', [['진주·거제·통영·사천', '뉴월드익스프레스']], true),
  /* 제주 */
  ...group('제주', 'jeju', [['제주', '제주점']]),
];

/* ---------- 홈 #network 권역 안내 ---------- */
export type Region = {
  id: RegionId;
  name: string;
  /** 권역에 속한 시·도 (안내 문구용) */
  cover: string;
  branches: Branch[];
};

const REGION_META: readonly Omit<Region, 'branches'>[] = [
  { id: 'seoul', name: '서울', cover: '서울특별시' },
  { id: 'incheon', name: '인천', cover: '인천광역시' },
  { id: 'gyeonggi', name: '경기', cover: '경기도' },
  { id: 'gangwon', name: '강원', cover: '강원특별자치도' },
  { id: 'chung', name: '대전·충청', cover: '대전 · 세종 · 충북 · 충남' },
  { id: 'jeolla', name: '광주·전라', cover: '광주 · 전북 · 전남' },
  { id: 'daegu', name: '대구·경북', cover: '대구 · 경북' },
  { id: 'busan', name: '부산·경남', cover: '부산 · 울산 · 경남' },
  { id: 'jeju', name: '제주', cover: '제주특별자치도' },
];

export const REGIONS: readonly Region[] = REGION_META.map((r) => ({
  ...r,
  branches: BRANCHES.filter((b) => b.regionId === r.id),
}));

export const DEFAULT_REGION_ID: RegionId = 'seoul';
