/**
 * 6-B AI 상담 챗봇 — 화면 문구
 */
import { COMPANY } from '@/lib/company';

export const CHAT_UI = {
  launcher: 'AI 상담',
  launcherLabel: 'AI 상담 열기',
  title: '통인 AI 상담',
  subtitle: '이사·보관·홈케어 궁금한 점을 물어보십시오',
  close: '상담 창 닫기',
  reset: '새 대화',
  greeting: `안녕하십니까, 통인익스프레스 AI 상담입니다. 서비스와 이용 방법을 안내해 드립니다. 정확한 견적과 계약 내용은 무료견적 신청 또는 ${COMPANY.phone}으로 확인해 주십시오.`,
  suggestionsTitle: '이런 것을 물어보실 수 있습니다',
  suggestions: ['견적은 어떻게 받나요?', '보관이사 기간은?', '7일 사후 점검이란?', '파손 시 보상은?'],
  inputLabel: '질문 입력',
  placeholder: '궁금한 점을 입력해 주십시오',
  send: '보내기',
  thinking: '답변을 준비하고 있습니다',
  counter: (n: number, max: number) => `${n}/${max}`,
  linksTitle: '관련 페이지',
  agentTitle: '상담원과 직접 이야기하시겠습니까?',
  agentPhone: `전화 ${COMPANY.phone}`,
  agentKakao: '카카오톡 상담',
  piiNotice: '이름·연락처·주소는 AI 상담에 남기지 않고 가렸습니다. 연락처는 견적 신청 폼에 남겨 주시면 담당자가 연락드립니다.',
  piiLink: '견적 신청 폼으로',
  limitReached: `대화가 길어져 이번 상담은 여기까지 안내해 드립니다. 이어서 궁금하신 점은 새 대화를 시작하시거나 ${COMPANY.phone}으로 문의해 주십시오.`,
  disclaimer: 'AI 안내는 참고용이며 정확한 내용은 상담원을 통해 확인해 주세요.',
} as const;

export const CHAT_FALLBACK = {
  default: `지금은 답변이 어렵습니다. ${COMPANY.phone}으로 연락 주세요.`,
  rateLimited: `질문이 많아 잠시 쉬어 가겠습니다. 1분 뒤 다시 질문해 주시거나 ${COMPANY.phone}으로 연락 주세요.`,
  dailyLimit: `오늘 AI 상담 이용량이 모두 소진되었습니다. ${COMPANY.phone} 또는 카카오톡 상담으로 연락 주세요.`,
} as const;
