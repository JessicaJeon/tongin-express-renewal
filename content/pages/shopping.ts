/**
 * /shopping 입주전용관 콘텐츠
 * - 기존 tonginexp.com/shopping 기준 (2026-12-08 확인): "통인익스프레스 X LOMAD", 가구 추천·배송일 지정 안내, 이미지 6장
 * - 기존 페이지에 쇼핑몰 외부 링크가 없음 → mallUrl 비워 둠 (값이 생기면 버튼이 자동으로 나타남)
 * - 가격·할인율은 쓰지 않음
 */
import type { ImageSpec } from '@/components/ui/SiteImage';
import { COMPANY } from '@/lib/company';

export const SHOPPING_PAGE = {
  lead: '통인익스프레스 고객만을 위한 입주 쇼핑 공간입니다. 새 집에 어울리는 가구를 이사 일정에 맞춰 준비하실 수 있습니다.',
  description: '통인익스프레스 X LOMAD 입주전용관. 이사 고객을 위한 가구 추천과 이사 일정에 맞춘 배송을 안내합니다.',
} as const;

export const SHOPPING_INTRO = {
  label: 'TONG-IN EXPRESS × LOMAD',
  title: '이사를 준비하며 가구를 바꾸신다면',
  body: [
    '새 집에 맞는 가구를 고르는 일은 이사 준비에서 가장 고민이 많은 부분입니다. 입주전용관에서는 전문 상담사가 공간과 취향에 맞는 가구를 추천해 드립니다.',
    '구매한 가구는 이사 날짜에 맞춰 배송일을 정할 수 있어, 새 집에 들어가는 날 바로 자리를 잡습니다.',
  ],
  points: ['전문 상담사의 가구 추천', '이사 날짜에 맞춘 배송일 지정', '통인익스프레스 이용 고객 전용 혜택'],
  // TODO: LOMAD 입주전용관 외부 URL 확인 — 기존 페이지에 링크 없음. 확인되면 아래에 넣기
  mallUrl: undefined as string | undefined,
  mallLabel: 'LOMAD 입주전용관 바로가기',
  consultLabel: '카카오톡으로 상담하기',
  consultUrl: COMPANY.kakao,
  image: {
    src: '/images/shopping/intro.jpg',
    alt: '이사 직원들이 상자를 들고 소파가 놓인 거실로 들어오는 모습',
    label: '입주전용관 대표 이미지',
    ratio: '4/3',
  } satisfies ImageSpec,
} as const;

export const SHOPPING_GALLERY = {
  label: 'GALLERY',
  title: '입주전용관 둘러보기',
  // 사진이 늘면 번호를 추가한다 (public/images/shopping/gallery-N.jpg) — docs/image-list.md
  images: [1].map((n) => ({
    src: `/images/shopping/gallery-${n}.jpg`,
    alt: ['원목 테이블과 의자가 놓인 따뜻한 분위기의 실내'][n - 1] ?? `통인 입주전용관 이미지 ${n}`,
    label: `입주전용관 이미지 ${n}`,
    ratio: '1/1',
  })) satisfies ImageSpec[],
} as const;
