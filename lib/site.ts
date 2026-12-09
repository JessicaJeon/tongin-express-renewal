/**
 * 사이트 공개 상태 — 검색엔진 수집 허용 여부를 한 곳에서 판단한다 (app/robots.ts · app/layout.tsx).
 * Vercel 프로덕션 배포이면서 SITE_INDEXABLE=true 일 때만 허용. 그 외(미리보기·로컬·오픈 전 프로덕션)는 전부 차단.
 * 값을 바꾸면 재배포해야 반영된다.
 */
export function isIndexable(): boolean {
  return process.env.VERCEL_ENV === 'production' && process.env.SITE_INDEXABLE === 'true';
}
