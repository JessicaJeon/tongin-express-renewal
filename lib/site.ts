/**
 * 사이트 공개 상태 — 검색엔진 수집 허용 여부를 한 곳에서 판단한다 (app/robots.ts · app/layout.tsx).
 * Vercel 프로덕션 배포이면서 SITE_INDEXABLE=true 일 때만 허용. 그 외(미리보기·로컬·오픈 전 프로덕션)는 전부 차단.
 * 값을 바꾸면 재배포해야 반영된다.
 */
/**
 * 구글 서치콘솔 소유 확인 값 (<meta name="google-site-verification"> 의 content) — app/layout.tsx 에서 사용.
 * 공개되는 값이라 비밀값이 아니다. 서치콘솔에서 받은 값을 손으로 옮겨 적지 말고 복사해 붙여 넣을 것 (I·l 혼동 주의).
 */
export const GOOGLE_SITE_VERIFICATION = 'O4baEWILbtie9KpipnCJ3ldrwybERiWM3vI7WoJUmgs';

export function isIndexable(): boolean {
  return process.env.VERCEL_ENV === 'production' && process.env.SITE_INDEXABLE === 'true';
}
