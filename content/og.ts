/**
 * 공유(OG) 이미지 문구 — lib/og.tsx 가 렌더링한다.
 * 여기 문구나 lib/nav.ts 메뉴 이름을 바꾸면 `node scripts/og-font.mts` 로 폰트 서브셋을 다시 만든다
 * (서브셋에 없는 글자는 공유 이미지에서 빈칸으로 나온다).
 */
import { COMPANY } from '@/lib/company';

export const OG_TEXT = {
  eyebrow: `${COMPANY.tagline.toUpperCase()} · ${COMPANY.brandEn}`,
  slogan: '100년의 신뢰 · 한국 최초 포장이사',
  claim: '프리미엄을 위한 프리미엄',
  phone: COMPANY.phone,
  brand: COMPANY.brandKo,
} as const;

/** 공유 이미지 대체 텍스트 */
export const ogAlt = (title: string) => `${title} — ${COMPANY.brandKo} · ${OG_TEXT.claim}`;
