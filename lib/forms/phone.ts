/** 전화번호 자동 하이픈 · 형식 검사 (클라이언트·서버 공용) */

/** 숫자만 남기고 02 지역번호 / 010 등 휴대폰·지역번호에 맞춰 하이픈을 넣는다 */
export function formatPhone(raw: string) {
  let v = raw.replace(/\D/g, '').slice(0, 11);
  if (v.startsWith('02')) {
    v = v.slice(0, 10);
    if (v.length > 5) v = v.length < 10 ? `${v.slice(0, 2)}-${v.slice(2, 5)}-${v.slice(5)}` : `${v.slice(0, 2)}-${v.slice(2, 6)}-${v.slice(6)}`;
    else if (v.length > 2) v = `${v.slice(0, 2)}-${v.slice(2)}`;
  } else {
    if (v.length > 7) v = v.length < 11 ? `${v.slice(0, 3)}-${v.slice(3, 6)}-${v.slice(6)}` : `${v.slice(0, 3)}-${v.slice(3, 7)}-${v.slice(7)}`;
    else if (v.length > 3) v = `${v.slice(0, 3)}-${v.slice(3)}`;
  }
  return v;
}

/** 02-123-4567 · 02-1234-5678 · 031-123-4567 · 010-1234-5678 */
export const PHONE_RE = /^(02-\d{3,4}|0\d{2}-\d{3,4})-\d{4}$/;
