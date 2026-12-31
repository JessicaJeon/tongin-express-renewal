/**
 * AI 스마트 견적 시뮬레이터 데이터 — 원본: _legacy/index.html <script> DATA
 * 가격 단위는 만원. 가격은 이 규칙표로만 산출한다 (CLAUDE.md 6장: AI가 가격을 만들지 않음).
 * 아이콘은 이름(string)으로만 두고 화면 컴포넌트에서 lucide-react로 매핑한다 (lib는 순수 데이터 유지).
 */

export type ServiceId = 'home' | 'office' | 'storage' | 'overseas' | 'mini' | 'care';
export type SizeId = 0 | 1 | 2 | 3;
export type OptionId = 'clean' | 'organize' | 'store' | 'ladder';
export type ServiceModalKey = 'family' | 'office' | 'storage' | 'care';

export type IconName =
  | 'home' | 'building-2' | 'warehouse' | 'globe-2' | 'package' | 'sparkles'
  | 'spray-can' | 'layout-grid' | 'arrow-up-from-line';

/** [최소, 최대] 만원 */
export type Range = readonly [number, number];
/** 평형(SizeId 0~3)별 범위 */
export type SizeTable<T> = readonly [T, T, T, T];

export type Service = { id: ServiceId; label: string; sub: string; icon: IconName };
export type Size = { id: SizeId; label: string; sub: string; office: string };
export type Option = { id: OptionId; label: string; sub: string; icon: IconName };

export const SERVICES: readonly Service[] = [
  { id: 'home', label: '가정이사', sub: 'Family', icon: 'home' },
  { id: 'office', label: '기업이사', sub: 'Office', icon: 'building-2' },
  { id: 'storage', label: '보관이사', sub: 'Storage', icon: 'warehouse' },
  { id: 'overseas', label: '해외이사', sub: 'Global', icon: 'globe-2' },
  { id: 'mini', label: '미니이사', sub: 'Mini', icon: 'package' },
  { id: 'care', label: '토탈홈케어', sub: 'Home Care', icon: 'sparkles' },
];

/** 문자열이 서비스 id 인지 (URL ?preset= 검사용) */
export const isServiceId = (v: unknown): v is ServiceId => SERVICES.some((s) => s.id === v);

/** 다른 페이지 → 홈 견적기로 이동하며 서비스를 미리 선택하는 주소 (Estimator 가 ?preset= 을 읽는다) */
export const estimatorHref = (id: ServiceId) => `/?preset=${id}#estimator`;

export const SIZES: readonly Size[] = [
  { id: 0, label: '10평대 이하', sub: '원룸·투룸', office: '10인 이하' },
  { id: 1, label: '20평대', sub: '소형 아파트', office: '10~30인' },
  { id: 2, label: '30평대', sub: '중형 아파트', office: '30~70인' },
  { id: 3, label: '40평대 이상', sub: '대형·주택', office: '70인 이상' },
];

export const OPTIONS: readonly Option[] = [
  { id: 'clean', label: '입주·거주 청소', sub: '+토탈홈케어', icon: 'spray-can' },
  { id: 'organize', label: '전문 정리수납 컨설팅', sub: '수납 동선 설계', icon: 'layout-grid' },
  { id: 'store', label: '단기·장기 창고 보관', sub: '항온·항습 창고', icon: 'warehouse' },
  { id: 'ladder', label: '사다리차 필요', sub: '고층·좁은 동선', icon: 'arrow-up-from-line' },
];

/** 서비스 × 평형 기본 가격 (만원) */
export const PRICE: Record<ServiceId, SizeTable<Range>> = {
  home: [[90, 140], [150, 220], [180, 230], [330, 480]], // 30평대: 2026-12-31 회사 지정 (180~230만원)
  office: [[250, 400], [400, 650], [650, 950], [950, 1500]],
  storage: [[130, 190], [200, 280], [290, 400], [410, 580]],
  overseas: [[450, 800], [700, 1100], [1000, 1600], [1500, 2500]],
  mini: [[35, 60], [55, 90], [80, 120], [110, 160]],
  care: [[40, 70], [60, 100], [90, 140], [130, 200]],
};

/** 옵션 × 평형 추가 가격 (만원) */
export const OPT_PRICE: Record<OptionId, SizeTable<Range>> = {
  clean: [[25, 40], [35, 55], [45, 70], [60, 95]],
  organize: [[30, 50], [45, 70], [60, 95], [85, 130]],
  store: [[20, 35], [30, 50], [45, 70], [60, 95]],
  ladder: [[15, 25], [18, 30], [22, 35], [25, 40]],
};

export const PACKAGE_NAME: Record<ServiceId, string> = {
  home: '시그니처 패밀리',
  office: '비즈니스 무브',
  storage: '세이프 스토리지',
  overseas: '글로벌 프레스티지',
  mini: '라이트 무브',
  care: '토탈 홈케어',
};

export const TRUCK: Record<ServiceId, SizeTable<string>> = {
  home: ['2.5톤 1대', '5톤 1대', '5톤 1대 + 1톤', '5톤 2대'],
  office: ['5톤 1대', '5톤 2대', '5톤 3대', '5톤 4대 이상'],
  storage: ['2.5톤 + 보관 컨테이너', '5톤 + 보관 컨테이너', '5톤 2대 + 컨테이너', '5톤 2대 + 대형 컨테이너'],
  overseas: ['20ft 컨테이너(LCL)', '20ft 컨테이너', '40ft 컨테이너', '40ft HC 컨테이너'],
  mini: ['1톤 1대', '1톤 1대', '2.5톤 1대', '2.5톤 1대'],
  care: ['장비 차량 1대', '장비 차량 1대', '장비 차량 2대', '장비 차량 2대'],
};

/** 견적기 기본 상태 (원본: state = { svc: 'home', size: 2, opts: new Set() }) */
export const DEFAULT_SERVICE: ServiceId = 'home';
export const DEFAULT_SIZE: SizeId = 2;

/* ---------------------------------------------------------
   서비스 상세 모달 (원본 MODAL)
--------------------------------------------------------- */
export type ServiceDetail = {
  seal: string;
  eng: string;
  title: string;
  /** 모달 하단 "이 서비스로 견적 시뮬레이션" 시 선택할 견적기 서비스 */
  svc: ServiceId;
  desc: string;
  /** [단계명, 설명] */
  steps: readonly (readonly [string, string])[];
  guarantee: readonly string[];
};

export const MODAL: Record<ServiceModalKey, ServiceDetail> = {
  family: {
    seal: '壹', eng: 'FAMILY MOVING', title: '가정이사', svc: 'home',
    desc: '베테랑 전담팀이 견적부터 사후 점검까지 한 팀으로 책임지는 통인의 대표 프리미엄 포장이사입니다. 가구·가전·의류·주방 살림을 품목별 전용 포장재로 보호하고, 새 집에서는 기존 생활 동선에 맞춰 그대로 정리해 드립니다.',
    steps: [
      ['전담 매니저 방문 상담', '짐량·동선·특수 품목을 정밀 진단하고 확정 견적을 안내합니다.'],
      ['품목별 맞춤 포장', '가구 모서리·가전·그릇·의류 전용 정품 포장재로 1:1 보호 포장합니다.'],
      ['무진동 차량 안전 운송', '무진동 차량과 적재 매뉴얼에 따라 파손 없이 운송합니다.'],
      ['배치 · 정리정돈', '배치도에 따라 가구를 놓고 주방·옷장 살림을 원래 자리대로 정리합니다.'],
      ['7일 무상 사후 점검', '설치·배치 불편 사항을 이사 후 7일간 무상으로 점검합니다.'],
    ],
    guarantee: ['전담 팀장 1인 책임 배정', '특수 포장재 100% 정품 사용', '이사화물 배상 책임보험 가입', '추가 요금 없는 확정 견적제'],
  },
  office: {
    seal: '貳', eng: 'OFFICE MOVING', title: '기업이사', svc: 'office',
    desc: '업무 공백을 최소화하는 사무실·법인 이전 전문 서비스입니다. 주말·야간 작업으로 월요일 아침 바로 업무를 시작할 수 있도록 하고, IT 서버·네트워크 장비와 보안 문서는 별도 동선과 봉인 절차로 관리합니다.',
    steps: [
      ['사전 실사 · 이전 계획 수립', '부서별 좌석 배치도와 이전 일정, 엘리베이터 사용 계획을 수립합니다.'],
      ['IT · 보안 자산 분리 관리', '서버·PC는 라벨링 후 정전기 방지 포장, 보안 문서는 봉인 박스로 이송합니다.'],
      ['주말 · 야간 집중 이전', '업무 시간 외 작업으로 영업 중단 시간을 최소화합니다.'],
      ['좌석별 배치 · 셋업 지원', '배치도대로 집기를 설치하고 PC 연결까지 지원합니다.'],
      ['이전 후 안정화 점검', '이전 후 7일간 누락·파손 여부를 함께 점검합니다.'],
    ],
    guarantee: ['법인 전담 PM 배정', '보안 문서 봉인 · 이력 관리', '주말 · 야간 작업 가능', '세금계산서 · 법인 정산 지원'],
  },
  storage: {
    seal: '參', eng: 'STORAGE MOVING', title: '보관이사', svc: 'storage',
    desc: '입주일이 맞지 않거나 리모델링 기간이 필요할 때, 살림을 안전하게 맡아 두는 보관이사 서비스입니다. 항온·항습 실내창고와 대형 실외창고 중 품목과 기간에 맞춰 선택할 수 있습니다.',
    steps: [
      ['보관 품목 · 기간 상담', '보관 기간과 품목 특성에 맞는 창고 유형을 추천합니다.'],
      ['보관 전용 포장', '장기 보관에 적합한 방습·방진 포장으로 품목을 보호합니다.'],
      ['실내 · 실외 창고 입고', '항온·항습 실내창고 또는 대형 실외창고에 개별 구역 단위로 입고합니다.'],
      ['보관 중 안전 관리', 'CCTV·출입 통제·정기 점검으로 보관 기간 동안 상태를 관리합니다.'],
      ['출고 · 새 집 배치', '원하는 날짜에 출고해 새 집에 배치와 정리까지 마칩니다.'],
    ],
    guarantee: ['항온 · 항습 실내창고 운영', '24시간 CCTV · 출입 통제', '보관 물품 보험 적용', '단기 · 장기 유연한 보관 기간'],
  },
  care: {
    seal: '肆', eng: 'TOTAL HOME CARE', title: '토탈홈케어', svc: 'care',
    desc: '이사는 짐을 옮기는 것으로 끝나지 않습니다. 입주 청소부터 전문 정리수납, 가구 재배치까지 새 집에서의 일상을 바로 시작할 수 있도록 한 번에 케어합니다.',
    steps: [
      ['입주 · 거주 청소', '이사 전 빈 집 상태에서 주방·욕실·창틀까지 전문 장비로 청소합니다.'],
      ['정리수납 컨설팅', '가족 구성과 생활 패턴에 맞춘 수납 동선을 설계합니다.'],
      ['전문 정리수납 시공', '옷장·주방·팬트리를 카테고리별로 정리하고 라벨링합니다.'],
      ['가구 재배치', '생활 동선과 채광을 고려해 가구 배치를 최적화합니다.'],
      ['케어 완료 점검', '고객과 함께 최종 확인 후 7일 내 불편 사항을 재방문 케어합니다.'],
    ],
    guarantee: ['청소 · 수납 전문 인력 직접 투입', '친환경 세제 · 전문 장비 사용', '이사와 원스톱 일정 연동', '재방문 보완 케어 보장'],
  },
};
