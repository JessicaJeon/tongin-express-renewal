/**
 * 개인정보 수집·이용 동의 전문 (폼 종류별)
 *
 * TODO: 회사 확인 필요 — 아래 수집 항목·목적·보유 기간은 화면 구성을 위한 초안입니다.
 *       개인정보처리방침(/privacy) 확정 문안과 맞춰 담당 부서 확인 후 교체하고, 확인되면 draft 를 false 로 바꿉니다.
 */
import type { InquiryType } from '@/lib/forms/schema';

export type PrivacyNotice = {
  items: string;
  purpose: string;
  retention: string;
};

export const PRIVACY_DRAFT = true;

export const PRIVACY_NOTICE: Record<InquiryType, PrivacyNotice> = {
  quote: {
    items: '성함, 연락처, 출발지·도착지 주소, 희망 일자, 서비스 유형, 견적 시뮬레이터 선택 내용, 요청사항',
    purpose: '이사 견적 상담, 방문 상담 일정 안내 및 연락',
    // TODO: 보유 기간 확인
    retention: '상담 목적 달성 후 지체 없이 파기합니다. 다만 관계 법령에 따라 보존이 필요한 경우 해당 기간 동안 보관합니다.',
  },
  voc: {
    items: '성함, 연락처, 이메일(선택), 의견 유형, 이용 일자(선택), 의견 내용',
    purpose: '고객 의견 확인 및 처리 결과 회신',
    // TODO: 보유 기간 확인
    retention: '의견 처리 완료 후 지체 없이 파기합니다. 다만 관계 법령에 따라 보존이 필요한 경우 해당 기간 동안 보관합니다.',
  },
  alliance: {
    items: '회사명, 담당자 성함, 연락처, 이메일, 제휴 분야, 제안 내용',
    purpose: '제휴 제안 검토 및 회신',
    // TODO: 보유 기간 확인
    retention: '제휴 검토 완료 후 지체 없이 파기합니다. 다만 관계 법령에 따라 보존이 필요한 경우 해당 기간 동안 보관합니다.',
  },
};

export const PRIVACY_UI = {
  itemsLabel: '수집 항목',
  purposeLabel: '수집·이용 목적',
  retentionLabel: '보유 및 이용 기간',
  refuse: '동의를 거부하실 수 있으며, 거부하시면 온라인 접수가 어렵습니다. 이 경우 대표전화로 상담하실 수 있습니다.',
  draftNote: '※ 이 안내문은 확정 전 초안이며, 개인정보처리방침 확정 시 함께 갱신됩니다.',
  policyLink: '개인정보처리방침 보기',
  agreeAndClose: '동의하고 닫기',
} as const;
