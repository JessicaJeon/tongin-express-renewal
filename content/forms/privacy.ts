/**
 * 개인정보 수집·이용 동의 전문 (폼 종류별)
 *
 * - quote(견적·상담 신청): 회사 제공 확정 문안 (content/legal/privacy.md 와 같은 내용, 2026-12-30)
 * - voc · alliance · franchise: TODO 회사 확인 필요 — 화면 구성을 위한 초안. 확정되면 draft 를 지웁니다.
 */
import type { InquiryType } from '@/lib/forms/schema';

export type PrivacyNotice = {
  items: string;
  purpose: string;
  retention: string;
  /** 확정 전 초안 — 안내문 아래에 초안 표시 */
  draft?: boolean;
};

export const PRIVACY_NOTICE: Record<InquiryType, PrivacyNotice> = {
  quote: {
    items: '성명, 연락처, 이사 예정일, 출발지 및 도착지 주소',
    purpose:
      '이사 서비스 신청 확인 및 고객 상담, 전화 상담·방문견적 및 견적서 제공, 담당 지점 배정 및 이사 일정 조율, 이사 계약 체결 및 서비스 제공, 서비스 품질관리·고객 불만 처리 및 사후관리, 고객이 신청한 보관이사·입주청소 등 부가서비스 상담',
    retention:
      '상담일로부터 3개월까지 보유하며, 이용 목적이 달성되거나 보유기간이 종료된 경우 지체 없이 파기합니다. 단, 관계 법령에 따라 보존이 필요한 경우 해당 법령에서 정한 기간 동안 보관합니다.',
  },
  voc: {
    items: '성함, 연락처, 이메일(선택), 의견 유형, 이용 일자(선택), 의견 내용',
    purpose: '고객 의견 확인 및 처리 결과 회신',
    // TODO: 보유 기간 확인
    draft: true,
    retention: '의견 처리 완료 후 지체 없이 파기합니다. 다만 관계 법령에 따라 보존이 필요한 경우 해당 기간 동안 보관합니다.',
  },
  alliance: {
    items: '회사명, 담당자 성함, 연락처, 이메일, 제휴 분야, 제안 내용',
    purpose: '제휴 제안 검토 및 회신',
    // TODO: 보유 기간 확인
    draft: true,
    retention: '제휴 검토 완료 후 지체 없이 파기합니다. 다만 관계 법령에 따라 보존이 필요한 경우 해당 기간 동안 보관합니다.',
  },
  franchise: {
    items: '성함, 연락처, 희망 지역, 관심 분야, 문의 내용',
    purpose: '가맹 상담 및 회신',
    // TODO: 보유 기간 확인
    draft: true,
    retention: '가맹 상담 완료 후 지체 없이 파기합니다. 다만 관계 법령에 따라 보존이 필요한 경우 해당 기간 동안 보관합니다.',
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
