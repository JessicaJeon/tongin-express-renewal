/**
 * 견적 계산 — 원본 _legacy/index.html calc()의 계산부를 순수 함수로 옮김.
 * DOM·상태에 의존하지 않는다. 같은 입력이면 항상 같은 결과.
 */
import {
  OPTIONS,
  OPT_PRICE,
  PACKAGE_NAME,
  PRICE,
  SERVICES,
  SIZES,
  TRUCK,
  type OptionId,
  type ServiceId,
  type SizeId,
} from './data';

export type EstimateInput = {
  svc: ServiceId;
  size: SizeId;
  /** 선택된 추가 옵션 (순서 무관) */
  opts: Iterable<OptionId>;
};

export type Tier = 'STANDARD' | 'PREMIUM' | 'ROYAL';

export type EstimateResult = {
  /** 추천 패키지명 (예: 통인 시그니처 패밀리 30 프리미엄) */
  pkg: string;
  tier: Tier;
  /** 예상 견적 범위 (원) */
  priceMin: number;
  priceMax: number;
  /** "2,300,000 ~ 3,200,000" (원 단위 표기 없이) */
  priceText: string;
  /** 추천 투입 인력 목록 (예: ['전문 패커 4명', '주방이모 1명']) */
  crew: string[];
  /** 예상 작업 시간 [최소, 최대] (시간) */
  hours: [number, number];
  timeText: string;
  truck: string;
  /** 포함 항목 */
  includes: string[];
  /** 결과 패널 게이지 폭 (%) */
  barPercent: number;
  /** 신청 폼 자동 입력용 요약 */
  summary: {
    svcLabel: string;
    sizeLabel: string;
    optLabels: string[];
  };
};

const toWon = (man: number) => man * 10000;
const fmt = (won: number) => won.toLocaleString('ko-KR');

export function calc({ svc, size, opts: optsIn }: EstimateInput): EstimateResult {
  const opts = new Set(optsIn);

  // 가격 (만원)
  let [lo, hi] = PRICE[svc][size];
  // 원본과 같은 순서(선택 순서와 무관하게 합산 결과는 동일)
  opts.forEach((o) => {
    if (svc === 'storage' && o === 'store') return; // 보관이사엔 이미 포함
    if (svc === 'care' && o === 'clean') return; // 토탈홈케어엔 이미 포함
    lo += OPT_PRICE[o][size][0];
    hi += OPT_PRICE[o][size][1];
  });

  // 인력 · 시간
  const crew: string[] = [];
  let hours: [number, number];
  switch (svc) {
    case 'home':
    case 'storage':
      crew.push(`전문 패커 ${[2, 3, 4, 6][size]}명`, `주방이모 ${size >= 3 ? 2 : 1}명`);
      hours = ([[4, 5], [5, 7], [7, 8], [8, 10]] as const)[size].slice() as [number, number];
      break;
    case 'office':
      crew.push(`이전 전문 인력 ${[4, 8, 14, 22][size]}명`, `IT 이전 엔지니어 ${[1, 1, 2, 3][size]}명`, '전담 PM 1명');
      hours = ([[6, 8], [8, 10], [10, 14], [14, 20]] as const)[size].slice() as [number, number];
      break;
    case 'overseas':
      crew.push(`수출 포장 전문가 ${[3, 4, 5, 6][size]}명`, '통관 코디네이터 1명');
      hours = ([[6, 8], [8, 10], [10, 12], [12, 16]] as const)[size].slice() as [number, number];
      break;
    case 'mini':
      crew.push(`전문 패커 ${[1, 2, 2, 3][size]}명`);
      hours = ([[2, 3], [3, 4], [4, 5], [5, 6]] as const)[size].slice() as [number, number];
      break;
    case 'care':
      crew.push(`클리닝 전문가 ${[2, 3, 4, 5][size]}명`);
      hours = ([[3, 4], [4, 6], [6, 7], [7, 9]] as const)[size].slice() as [number, number];
      break;
  }
  if (opts.has('clean') && svc !== 'care') crew.push(`클리닝 전문가 ${size >= 2 ? 3 : 2}명`);
  if (opts.has('organize')) {
    crew.push(`정리수납 전문가 ${size >= 2 ? 3 : 2}명`);
    hours = [hours[0] + 1, hours[1] + 2];
  }
  if (opts.has('ladder')) {
    crew.push('사다리차 기사 1명');
    hours = [Math.max(2, hours[0] - 1), Math.max(3, hours[1] - 1)];
  }

  // 등급 · 패키지
  const tierScore = opts.size + (size >= 2 ? 1 : 0);
  const tier: Tier = tierScore >= 4 ? 'ROYAL' : tierScore >= 2 ? 'PREMIUM' : 'STANDARD';
  const sizeNum = [10, 20, 30, 40][size];
  const sizeTag = svc === 'office' ? ['S', 'M', 'L', 'XL'][size] : String(sizeNum);
  const tierTag = tier === 'ROYAL' ? ' 로열' : tier === 'PREMIUM' ? ' 프리미엄' : '';
  const pkg = `통인 ${PACKAGE_NAME[svc]} ${sizeTag}${tierTag}`;
  const timeText = svc === 'overseas' ? `포장 ${hours[0]}~${hours[1]}시간 · 해상 4~8주` : `약 ${hours[0]}~${hours[1]}시간`;

  // 포함 항목
  const includes = ['전담 팀장 1:1 배정', '특수 포장재 100% 정품', '7일 무상 사후점검'];
  if (opts.has('clean') || svc === 'care') includes.push('입주·거주 전문 청소');
  if (opts.has('organize')) includes.push('정리수납 컨설팅 & 시공');
  if (opts.has('store') || svc === 'storage') includes.push('항온·항습 창고 보관');
  if (opts.has('ladder')) includes.push('사다리차 작업 포함');

  const priceMin = toWon(lo);
  const priceMax = toWon(hi);
  const sz = SIZES[size];

  return {
    pkg,
    tier,
    priceMin,
    priceMax,
    priceText: `${fmt(priceMin)} ~ ${fmt(priceMax)}`,
    crew,
    hours,
    timeText,
    truck: TRUCK[svc][size],
    includes,
    barPercent: Math.min(100, Math.max(12, (hi / 2800) * 100)),
    summary: {
      svcLabel: SERVICES.find((s) => s.id === svc)!.label,
      sizeLabel: svc === 'office' ? `${sz.label}(${sz.office})` : sz.label,
      optLabels: OPTIONS.filter((o) => opts.has(o.id)).map((o) => o.label),
    },
  };
}
