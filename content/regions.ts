/**
 * 전국 권역 · 지점 — 홈 #network (원본 REGIONS). 4단계 /customer/franchisee 에서도 같은 데이터를 쓴다.
 * ※ 프로토타입 시연용 샘플 데이터. 실제 지점 정보로 교체 필요 (TODO)
 */
export type Region = {
  id: string;
  name: string;
  hub: string;
  centers: string[];
  cover: string;
  tel: string;
};

export const REGIONS: Region[] = [
  { id: 'seoul', name: '서울', hub: '서울 본사 · 서초 통합관제센터', centers: ['강남·서초 직영센터', '송파·강동 센터', '마포·용산 센터', '노원·강북 센터'], cover: '서울 25개 자치구 전역', tel: '1899-0123' },
  { id: 'incheon', name: '인천', hub: '인천 서부 센터', centers: ['송도·연수 센터', '부평·계양 센터', '청라·서구 센터'], cover: '인천 전역 · 강화·옹진 협의', tel: '1899-0123' },
  { id: 'gyeonggi', name: '경기', hub: '경기 남부 거점 · 물류창고', centers: ['분당·판교 센터', '수원·용인 센터', '일산·파주 센터', '하남·남양주 센터'], cover: '경기 31개 시·군 전역', tel: '1899-0123' },
  { id: 'gangwon', name: '강원', hub: '강원 센터', centers: ['춘천 센터', '원주 센터', '강릉 센터'], cover: '강원 영서·영동 전역', tel: '1899-0123' },
  { id: 'chung', name: '대전·충청', hub: '대전 중부 거점', centers: ['대전 유성 센터', '세종 센터', '천안·아산 센터', '청주 센터'], cover: '대전·세종·충북·충남', tel: '1899-0123' },
  { id: 'jeolla', name: '광주·전라', hub: '광주 호남 거점', centers: ['광주 상무 센터', '전주 센터', '여수·순천 센터'], cover: '광주·전북·전남', tel: '1899-0123' },
  { id: 'daegu', name: '대구·경북', hub: '대구 영남 북부 거점', centers: ['대구 수성 센터', '포항 센터', '구미 센터'], cover: '대구·경북 전역', tel: '1899-0123' },
  { id: 'busan', name: '부산·울산·경남', hub: '부산 영남 남부 거점', centers: ['부산 해운대 센터', '울산 센터', '창원 센터'], cover: '부산·울산·경남 전역', tel: '1899-0123' },
  { id: 'jeju', name: '제주', hub: '제주 센터 · 해상 연계', centers: ['제주시 센터', '서귀포 협력점'], cover: '제주 전역 · 육지↔제주 해상 이사', tel: '1899-0123' },
];

export const DEFAULT_REGION_ID = 'seoul';
