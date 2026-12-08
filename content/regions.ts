/**
 * 전국 권역 · 지점 — 한 곳에서 관리하고 홈 #network 와 /customer/franchisee 가 함께 쓴다.
 * - BRANCHES: 지점 한 곳씩 (17개 시·도 중 하나 + 홈 권역 id)
 * - REGIONS: 홈 권역 안내 — 권역별 '주요 지점' 목록은 BRANCHES 에서 만든다
 *
 * ※ 프로토타입 시연용 샘플 데이터. 실제 지점 정보로 교체 필요 (TODO)
 *   기존 tonginexp.com/customer/franchisee 에는 지점 목록이 없고 "184개 전국 가맹점" 수치와 배너 이미지만 있음 (2026-12-08 확인)
 */
import { COMPANY } from '@/lib/company';

/** 17개 시·도 (표기 순서 = 필터 순서) */
export const SIDO = [
  '서울', '부산', '대구', '인천', '광주', '대전', '울산', '세종', '경기',
  '강원', '충북', '충남', '전북', '전남', '경북', '경남', '제주',
] as const;
export type Sido = (typeof SIDO)[number];

export type RegionId = 'seoul' | 'incheon' | 'gyeonggi' | 'gangwon' | 'chung' | 'jeolla' | 'daegu' | 'busan' | 'jeju';

export type Branch = { id: string; name: string; sido: Sido; regionId: RegionId; tel: string };

// TODO: 지점별 전화번호 — 확인 전까지 모두 대표번호
const TEL = COMPANY.phone;

export const BRANCHES: readonly Branch[] = [
  { id: 'gangnam-seocho', name: '강남·서초 직영센터', sido: '서울', regionId: 'seoul', tel: TEL },
  { id: 'songpa-gangdong', name: '송파·강동 센터', sido: '서울', regionId: 'seoul', tel: TEL },
  { id: 'mapo-yongsan', name: '마포·용산 센터', sido: '서울', regionId: 'seoul', tel: TEL },
  { id: 'nowon-gangbuk', name: '노원·강북 센터', sido: '서울', regionId: 'seoul', tel: TEL },
  { id: 'songdo-yeonsu', name: '송도·연수 센터', sido: '인천', regionId: 'incheon', tel: TEL },
  { id: 'bupyeong-gyeyang', name: '부평·계양 센터', sido: '인천', regionId: 'incheon', tel: TEL },
  { id: 'cheongna-seogu', name: '청라·서구 센터', sido: '인천', regionId: 'incheon', tel: TEL },
  { id: 'bundang-pangyo', name: '분당·판교 센터', sido: '경기', regionId: 'gyeonggi', tel: TEL },
  { id: 'suwon-yongin', name: '수원·용인 센터', sido: '경기', regionId: 'gyeonggi', tel: TEL },
  { id: 'ilsan-paju', name: '일산·파주 센터', sido: '경기', regionId: 'gyeonggi', tel: TEL },
  { id: 'hanam-namyangju', name: '하남·남양주 센터', sido: '경기', regionId: 'gyeonggi', tel: TEL },
  { id: 'chuncheon', name: '춘천 센터', sido: '강원', regionId: 'gangwon', tel: TEL },
  { id: 'wonju', name: '원주 센터', sido: '강원', regionId: 'gangwon', tel: TEL },
  { id: 'gangneung', name: '강릉 센터', sido: '강원', regionId: 'gangwon', tel: TEL },
  { id: 'daejeon-yuseong', name: '대전 유성 센터', sido: '대전', regionId: 'chung', tel: TEL },
  { id: 'sejong', name: '세종 센터', sido: '세종', regionId: 'chung', tel: TEL },
  { id: 'cheonan-asan', name: '천안·아산 센터', sido: '충남', regionId: 'chung', tel: TEL },
  { id: 'cheongju', name: '청주 센터', sido: '충북', regionId: 'chung', tel: TEL },
  { id: 'gwangju-sangmu', name: '광주 상무 센터', sido: '광주', regionId: 'jeolla', tel: TEL },
  { id: 'jeonju', name: '전주 센터', sido: '전북', regionId: 'jeolla', tel: TEL },
  { id: 'yeosu-suncheon', name: '여수·순천 센터', sido: '전남', regionId: 'jeolla', tel: TEL },
  { id: 'daegu-suseong', name: '대구 수성 센터', sido: '대구', regionId: 'daegu', tel: TEL },
  { id: 'pohang', name: '포항 센터', sido: '경북', regionId: 'daegu', tel: TEL },
  { id: 'gumi', name: '구미 센터', sido: '경북', regionId: 'daegu', tel: TEL },
  { id: 'busan-haeundae', name: '부산 해운대 센터', sido: '부산', regionId: 'busan', tel: TEL },
  { id: 'ulsan', name: '울산 센터', sido: '울산', regionId: 'busan', tel: TEL },
  { id: 'changwon', name: '창원 센터', sido: '경남', regionId: 'busan', tel: TEL },
  { id: 'jeju-si', name: '제주시 센터', sido: '제주', regionId: 'jeju', tel: TEL },
  { id: 'seogwipo', name: '서귀포 협력점', sido: '제주', regionId: 'jeju', tel: TEL },
];

/* ---------- 홈 #network 권역 안내 ---------- */
export type Region = {
  id: RegionId;
  name: string;
  hub: string;
  /** 주요 지점 이름 — BRANCHES 에서 만든다 */
  centers: string[];
  cover: string;
  tel: string;
};

const REGION_META: readonly Omit<Region, 'centers'>[] = [
  { id: 'seoul', name: '서울', hub: '서울 본사 · 서초 통합관제센터', cover: '서울 25개 자치구 전역', tel: TEL },
  { id: 'incheon', name: '인천', hub: '인천 서부 센터', cover: '인천 전역 · 강화·옹진 협의', tel: TEL },
  { id: 'gyeonggi', name: '경기', hub: '경기 남부 거점 · 물류창고', cover: '경기 31개 시·군 전역', tel: TEL },
  { id: 'gangwon', name: '강원', hub: '강원 센터', cover: '강원 영서·영동 전역', tel: TEL },
  { id: 'chung', name: '대전·충청', hub: '대전 중부 거점', cover: '대전·세종·충북·충남', tel: TEL },
  { id: 'jeolla', name: '광주·전라', hub: '광주 호남 거점', cover: '광주·전북·전남', tel: TEL },
  { id: 'daegu', name: '대구·경북', hub: '대구 영남 북부 거점', cover: '대구·경북 전역', tel: TEL },
  { id: 'busan', name: '부산·울산·경남', hub: '부산 영남 남부 거점', cover: '부산·울산·경남 전역', tel: TEL },
  { id: 'jeju', name: '제주', hub: '제주 센터 · 해상 연계', cover: '제주 전역 · 육지↔제주 해상 이사', tel: TEL },
];

export const REGIONS: readonly Region[] = REGION_META.map((r) => ({
  ...r,
  centers: BRANCHES.filter((b) => b.regionId === r.id).map((b) => b.name),
}));

export const DEFAULT_REGION_ID: RegionId = 'seoul';
