/**
 * 홈 섹션 · 헤더 사이 신호 (window CustomEvent).
 * Header(레이아웃)와 홈 섹션은 서로 다른 트리라 props로 연결할 수 없어 이벤트로 주고받는다.
 *
 * - open-service-modal : GNB · 서비스 카드 → ServiceModal 열기   (원본 data-open-modal)
 * - estimator-preset   : GNB 해외이사 · 모달 CTA → Estimator 서비스 선택 (원본 data-preset, m-cta)
 * - apply-estimate     : Estimator 결과 → ApplyForm 자동 입력      (원본 est-apply)
 */
import type { OptionId, ServiceId, ServiceModalKey, SizeId } from './estimate/data';
import type { EstimateResult } from './estimate/calc';

/** 견적기 선택값 (접수 시 서버가 이 값으로 금액을 다시 계산한다) */
export type EstimateSelectionInput = { svc: ServiceId; size: SizeId; opts: OptionId[] };

export type EstimatePrefill = {
  svcLabel: string;
  sizeLabel: string;
  optLabels: string[];
  pkg: string;
  /** "2,300,000 ~ 3,200,000원" */
  price: string;
  crew: string;
  input: EstimateSelectionInput;
};

export type HomeEventMap = {
  'open-service-modal': ServiceModalKey;
  'estimator-preset': ServiceId;
  'apply-estimate': EstimatePrefill;
};

export type HomeEventName = keyof HomeEventMap;

const PREFIX = 'tongin:';

export function emitHomeEvent<K extends HomeEventName>(name: K, detail: HomeEventMap[K]) {
  window.dispatchEvent(new CustomEvent(PREFIX + name, { detail }));
}

export function homeEventType(name: HomeEventName) {
  return PREFIX + name;
}

/** calc() 결과 → 폼 자동 입력용 값 */
export function toPrefill(r: EstimateResult, input: EstimateSelectionInput): EstimatePrefill {
  return {
    ...r.summary,
    input,
    pkg: r.pkg,
    price: `${r.priceText}원`,
    crew: r.crew.join(' + '),
  };
}
