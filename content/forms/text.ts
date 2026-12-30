/**
 * 접수 폼 공통 문구 · 고객의소리 · 제휴문의 · 가맹 상담 폼 구성
 * (홈 견적 폼 문구는 content/home.ts 의 APPLY)
 */
import { COMPANY } from '@/lib/company';

export const FORM_MSG = {
  required: '필수 항목입니다.',
  name: '성함을 입력해 주세요.',
  phone: '연락처를 010-0000-0000 형식으로 입력해 주세요.',
  email: '이메일 주소를 확인해 주세요.',
  address: '주소를 입력하거나 검색해 주세요.',
  service: '서비스 유형을 선택해 주세요.',
  date: '희망 일자를 선택해 주세요.',
  datePast: '오늘 이후 날짜를 선택해 주세요.',
  agree: '개인정보 수집·이용에 동의해 주세요.',
  content: '내용을 10자 이상 입력해 주세요.',
  tooLong: (n: number) => `${n}자 이내로 입력해 주세요.`,
  select: '항목을 선택해 주세요.',
  company: '회사명을 입력해 주세요.',
} as const;

export const FORM_TEXT = {
  requiredMark: '필수',
  optional: '선택',
  selectPlaceholder: '선택해 주세요',
  submitting: '접수하고 있습니다',
  addressSearch: '주소 검색',
  addressSearchLabel: (field: string) => `${field} 검색`,
  addressHint: '검색 후 동·호수 등 상세 주소를 이어서 입력해 주십시오.',
  addressModalTitle: '검색',
  addressLoading: '주소 검색 화면을 불러오고 있습니다',
  addressLoadFail: '주소 검색을 불러오지 못했습니다. 주소를 직접 입력해 주십시오.',
  agreeView: '전문 보기',
  agreeTitle: '개인정보 수집·이용 동의',
  close: '닫기',
  honeypot: '이 칸은 비워 두십시오',
  fixErrors: '입력 내용을 확인해 주세요.',
  /** 서버 접수 실패 */
  failTitle: '접수 중 문제가 생겼습니다',
  fail: `잠시 후 다시 시도해 주시거나, 전화 ${COMPANY.phone}으로 문의해 주십시오.`,
  rateLimited: `요청이 많아 잠시 접수가 제한되었습니다. 1분 뒤 다시 시도해 주시거나, 전화 ${COMPANY.phone}으로 문의해 주십시오.`,
  receiptLabel: '접수번호',
} as const;

/** 단순 접수 폼(고객의소리·제휴문의) 항목 정의 — 화면은 이 데이터로 그린다 */
export type SimpleField = {
  name: string;
  label: string;
  kind: 'text' | 'tel' | 'email' | 'date' | 'select' | 'textarea';
  required?: boolean;
  placeholder?: string;
  options?: readonly string[];
  autoComplete?: string;
  /** 넓은 칸 (두 칸 차지) */
  wide?: boolean;
  maxLength?: number;
};

export const VOC_CATEGORIES = ['칭찬', '불편', '제안', '기타'] as const;
export const ALLIANCE_FIELDS = ['제휴 마케팅', '기업 이사·임직원 발령', '부동산·인테리어', '기타'] as const;
export const FRANCHISE_REGIONS = ['서울', '인천·경기', '강원', '대전·세종·충청', '광주·전라', '대구·부산·울산·경상', '제주'] as const;
export const FRANCHISE_FIELDS = ['이사 가맹', '홈케어 가맹', '기타'] as const;

export const VOC_FORM = {
  label: 'VOICE OF CUSTOMER',
  title: '고객님의 의견을 들려주십시오',
  description: '칭찬과 불편, 제안 모두 소중히 듣겠습니다. 남겨 주신 내용은 담당 부서에서 확인한 뒤 연락드립니다.',
  submit: '의견 보내기',
  doneTitle: '소중한 의견이 접수되었습니다',
  doneDesc: '담당 부서에서 내용을 확인한 뒤 남겨 주신 연락처로 회신드리겠습니다.',
  again: '다른 의견 남기기',
  agree: '[필수] 고객 의견 접수·회신을 위한 개인정보 수집·이용에 동의합니다.',
  fields: [
    { name: 'name', label: '성함', kind: 'text', required: true, placeholder: '홍길동', autoComplete: 'name', maxLength: 30 },
    { name: 'phone', label: '연락처', kind: 'tel', required: true, placeholder: '010-0000-0000', autoComplete: 'tel' },
    { name: 'email', label: '이메일', kind: 'email', placeholder: 'name@example.com', autoComplete: 'email' },
    { name: 'category', label: '의견 유형', kind: 'select', required: true, options: VOC_CATEGORIES },
    { name: 'usedDate', label: '이용 일자', kind: 'date' },
    { name: 'content', label: '내용', kind: 'textarea', required: true, wide: true, placeholder: '이용하신 서비스와 지점, 남기실 의견을 자유롭게 적어 주십시오.', maxLength: 2000 },
  ] satisfies SimpleField[],
} as const;

export const ALLIANCE_FORM = {
  label: 'PARTNERSHIP',
  title: '통인익스프레스와 함께할 제휴를 기다립니다',
  description: '기업 이사, 임직원 복지, 공동 마케팅 등 제휴 제안을 남겨 주시면 담당자가 검토 후 연락드립니다.',
  submit: '제휴 문의 보내기',
  doneTitle: '제휴 문의가 접수되었습니다',
  doneDesc: '담당자가 제안 내용을 검토한 뒤 남겨 주신 연락처로 회신드리겠습니다.',
  again: '다른 문의 남기기',
  agree: '[필수] 제휴 문의 검토·회신을 위한 개인정보 수집·이용에 동의합니다.',
  fields: [
    { name: 'company', label: '회사명', kind: 'text', required: true, placeholder: '(주)회사명', autoComplete: 'organization', maxLength: 60 },
    { name: 'name', label: '담당자 성함', kind: 'text', required: true, placeholder: '홍길동', autoComplete: 'name', maxLength: 30 },
    { name: 'phone', label: '연락처', kind: 'tel', required: true, placeholder: '010-0000-0000', autoComplete: 'tel' },
    { name: 'email', label: '이메일', kind: 'email', required: true, placeholder: 'name@company.com', autoComplete: 'email' },
    { name: 'field', label: '제휴 분야', kind: 'select', required: true, options: ALLIANCE_FIELDS, wide: true },
    { name: 'content', label: '제안 내용', kind: 'textarea', required: true, wide: true, placeholder: '제휴 목적과 기대 효과, 일정 등을 적어 주십시오.', maxLength: 2000 },
  ] satisfies SimpleField[],
} as const;

export const FRANCHISE_FORM = {
  label: 'FRANCHISE',
  title: '가맹 상담 신청',
  description: '희망 지역과 연락처를 남겨 주시면 가맹 담당자가 확인한 뒤 연락드립니다. 상담 내용은 가맹 상담 외의 용도로 쓰지 않습니다.',
  submit: '가맹 상담 신청하기',
  doneTitle: '가맹 상담 신청이 접수되었습니다',
  doneDesc: '가맹 담당자가 내용을 확인한 뒤 남겨 주신 연락처로 연락드리겠습니다.',
  again: '다시 신청하기',
  agree: '[필수] 개인정보 수집·이용에 동의합니다.',
  marketingAgree: '[선택] 가맹 관련 소식 및 혜택 안내 수신에 동의합니다.',
  /** 폼 옆 안내 — 가맹 문의 전용 번호 · 가맹 사이트 */
  side: { title: '가맹 문의 바로 연결', partnerLabel: '통인익스프레스 가맹 사이트', newTab: '(새 창)' },
  fields: [
    { name: 'name', label: '성함', kind: 'text', required: true, placeholder: '홍길동', autoComplete: 'name', maxLength: 30 },
    { name: 'phone', label: '연락처', kind: 'tel', required: true, placeholder: '010-0000-0000', autoComplete: 'tel' },
    { name: 'region', label: '희망 지역', kind: 'select', required: true, options: FRANCHISE_REGIONS },
    { name: 'field', label: '관심 분야', kind: 'select', required: true, options: FRANCHISE_FIELDS },
    { name: 'email', label: '이메일', kind: 'email', wide: true, placeholder: 'name@example.com', autoComplete: 'email' },
    { name: 'memo', label: '문의 내용', kind: 'textarea', wide: true, placeholder: '희망 상권, 업계 경력, 궁금한 점 등을 자유롭게 적어 주십시오.', maxLength: 1000 },
  ] satisfies SimpleField[],
} as const;

/** 폼 옆 안내 (전화·카카오·이메일) */
export const FORM_SIDE = {
  title: '바로 상담을 원하시면',
  phoneLabel: '대표전화',
  kakaoLabel: '카카오톡 상담',
  emailLabel: '이메일',
} as const;
