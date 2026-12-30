/**
 * 개인정보 수집·이용 동의 전문 (폼 종류별)
 *
 * - quote(견적·상담 신청): 회사 제공 확정 문안 (content/legal/privacy.md 와 같은 내용, 2026-12-30)
 * - franchise(가맹 상담): 회사 제공 정식 문안 — 필수·선택 동의 전문은 아래 FRANCHISE_CONSENT (2026-12-30 v1)
 * - voc · alliance: TODO 회사 확인 필요 — 화면 구성을 위한 초안. 확정되면 draft 를 지웁니다.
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
    items: '성명, 연락처, 이메일(선택 입력), 희망 지역, 관심 분야, 문의 내용(선택 입력)',
    purpose: '가맹 상담 신청 접수, 본인 확인, 상담 진행 및 결과 안내, 문의 응대',
    retention: '상담 종료 후 1년간 보관한 뒤 지체 없이 파기합니다.',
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

/* ---------- 가맹 상담 — 정식 동의 전문 (필수 · 선택) ---------- */

/** 동의 전문 한 편 — 전문 보기 팝업에 그대로 보인다 */
export type ConsentDoc = {
  title: string;
  intro?: string;
  sections: { heading: string; body: readonly string[] }[];
  /** 마지막 줄 — '[개인정보처리방침]' 자리에 /privacy 링크를 넣는다 */
  outro?: { before: string; link: string; after: string };
};

/**
 * 가맹 상담 동의 문구 — 문구를 고치면 version 도 바꾼다.
 * version 은 접수 때 시트 '가맹문의' 탭의 '동의 문구 버전' 열에 함께 기록된다 (언제 어떤 문구로 동의받았는지 추적).
 */
export const FRANCHISE_CONSENT = {
  version: '2026-12-30 v1',
  required: {
    title: '개인정보 수집·이용 동의 (필수)',
    intro: "주식회사 통인익스프레스(이하 '회사')는 가맹 상담을 위해 아래와 같이 개인정보를 수집·이용합니다.",
    sections: [
      { heading: '1. 수집·이용 목적', body: ['가맹 상담 신청 접수, 본인 확인, 상담 진행 및 결과 안내, 문의 응대'] },
      // 폼의 실제 항목 (content/forms/text.ts FRANCHISE_FORM.fields 와 맞출 것)
      { heading: '2. 수집 항목', body: ['성명, 연락처, 이메일(선택 입력), 희망 지역, 관심 분야, 문의 내용(선택 입력)'] },
      {
        heading: '3. 보유 및 이용 기간',
        body: [
          '상담 종료 후 1년간 보관한 뒤 지체 없이 파기합니다.',
          '단, 이용자가 삭제를 요청하는 경우 즉시 파기하며, 관계 법령에 따라 보존할 필요가 있는 경우 해당 기간 동안 보관합니다.',
        ],
      },
      {
        heading: '4. 동의를 거부할 권리 및 불이익',
        body: ['귀하는 개인정보 수집·이용에 대한 동의를 거부할 권리가 있습니다.', '다만, 동의를 거부하실 경우 가맹 상담 신청이 제한됩니다.'],
      },
    ],
    outro: { before: '자세한 내용은 ', link: '개인정보처리방침', after: '을 참고해 주세요.' },
  },
  marketing: {
    title: '가맹 관련 소식 및 혜택 안내 수신 동의 (선택)',
    sections: [
      { heading: '1. 이용 목적', body: ['가맹 모집 소식, 사업 설명회, 가맹 혜택 안내'] },
      { heading: '2. 이용 항목', body: ['성명, 연락처, 이메일'] },
      { heading: '3. 보유 및 이용 기간', body: ['동의 철회 시 또는 상담 종료 후 1년까지'] },
      { heading: '4. 안내 방법', body: ['문자, 전화, 이메일'] },
      {
        heading: '5. 동의 거부 및 철회',
        body: ['동의를 거부하셔도 가맹 상담 신청에는 불이익이 없습니다.', '수신 동의는 언제든지 가맹 문의처(070-4554-8604~6)로 철회할 수 있습니다.'],
      },
    ],
  },
} as const satisfies { version: string; required: ConsentDoc; marketing: ConsentDoc };
