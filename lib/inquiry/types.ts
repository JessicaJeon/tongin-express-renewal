/**
 * 접수 전달 모듈 공통 타입
 *
 * 폼·API 는 InquiryPayload 하나만 만든다. 받는 곳(구글시트, CS 시스템 …)에 맞춘 필드 이름·형식 변환은
 * 각 sender(lib/inquiry/senders/*) 안에서만 한다 — 받는 곳이 바뀌어도 폼·API 코드는 그대로 둔다.
 */
import type { InquiryData, InquiryType } from '@/lib/forms/schema';

/** 서버가 calc()로 다시 계산한 견적 결과 (클라이언트가 보낸 금액은 쓰지 않는다) */
export type EstimateSnapshot = {
  svc: string;
  svcLabel: string;
  sizeLabel: string;
  optLabels: string[];
  pkg: string;
  /** "2,300,000 ~ 3,200,000원" */
  priceText: string;
  priceMin: number;
  priceMax: number;
  crew: string[];
};

export type InquiryPayload = {
  /** 접수번호 TI-YYYYMMDD-XXXX */
  receiptNo: string;
  /** ISO 8601 (UTC) */
  receivedAt: string;
  type: InquiryType;
  /** 스키마 검증을 통과한 폼 값 (동의 여부 포함) */
  data: InquiryData;
  /** 견적 폼에서 시뮬레이터 결과를 함께 보낸 경우 */
  estimate?: EstimateSnapshot;
  /** 접수 경로 (예: '/', '/quote') — 참고용 */
  source?: string;
};

export type SendResult = { ok: boolean; id?: string; error?: string };

export interface Sender {
  /** 로그용 이름 (INQUIRY_TARGET 값과 같게) */
  readonly name: string;
  /** 필요한 환경변수가 모두 있는지 */
  configured(): boolean;
  send(payload: InquiryPayload): Promise<SendResult>;
}
