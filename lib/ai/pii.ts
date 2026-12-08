/**
 * 개인정보(전화번호·주소) 가리기 — AI 로 보내기 전에 서버에서, 화면 안내용으로 브라우저에서도 같은 규칙을 쓴다.
 * 완벽한 탐지가 아니라 흔한 형태를 막는 1차 방어선이다. (TODO: 운영 중 놓친 형태가 보이면 규칙 추가)
 */
export type PiiResult = { text: string; phone: boolean; address: boolean };

const PHONE_PATTERNS: RegExp[] = [
  /(?:\+?82[-.\s]?0?|0)\d{1,2}[-.\s)]?\d{3,4}[-.\s]?\d{4}/g, // 010-1234-5678, 02 123 4567, +82 10-…
  /(?<!\d)1[5-9]\d{2}[-.\s]?\d{4}(?!\d)/g, // 1588-0000 대표번호형
  /(?<!\d)\d{9,11}(?!\d)/g, // 숫자만 9~11자리
];

/** 번지 숫자 뒤에 단위가 오면 주소가 아니다 (4층, 32평, 2대, 25명 …) */
const NOT_UNIT = String.raw`(?!\d)(?!\s?(?:층|평|대|명|개|회|일|시|분|년|월|차|톤|kg|m|미터|센티|인))`;

const ADDRESS_PATTERNS: RegExp[] = [
  /\d{1,4}\s?동\s?\d{1,4}\s?호/g, // 101동 1203호
  new RegExp(String.raw`(?<![가-힣])[가-힣]{1,10}로\d{1,3}(?:번)?길\s?\d{1,4}(?:-\d{1,4})?` + NOT_UNIT, 'g'), // 테헤란로10길 5
  new RegExp(String.raw`(?<![가-힣])(?!가로|세로)[가-힣]{1,10}(?:로|길)\s?\d{1,4}(?:번길)?(?:\s?\d{1,4})?(?:-\d{1,4})?` + NOT_UNIT, 'g'), // 마방로 48, 정자일로 95
  new RegExp(String.raw`(?<![가-힣])[가-힣]{1,6}(?:동|리|가)\s?\d{1,5}(?:-\d{1,5})?(?:번지)?` + NOT_UNIT, 'g'), // 반포동 123-4, 광암동 263-3번지
];

export function maskPii(input: string): PiiResult {
  let text = input;
  let phone = false;
  let address = false;
  for (const re of PHONE_PATTERNS) {
    text = text.replace(re, () => {
      phone = true;
      return '[전화번호]';
    });
  }
  for (const re of ADDRESS_PATTERNS) {
    text = text.replace(re, () => {
      address = true;
      return '[주소]';
    });
  }
  return { text, phone, address };
}
