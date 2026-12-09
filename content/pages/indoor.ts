/**
 * /indoor 실내창고 콘텐츠
 * - 기존 페이지는 이미지 중심. 특징은 이미지 alt("항온항습 창고 사진", "철저한 공간분리, ADT, 직원 일러스트") 기준
 * - 온·습도 범위, 면적, 위치, 요금은 기존 페이지에 없음 → 쓰지 않음
 * - 이미지: public/images/indoor/ (파일이 없으면 자리표시자)
 */
import { LayoutGrid, ShieldCheck, Thermometer, UserCheck } from 'lucide-react';
import type { FeatureItem } from '@/components/sections/FeatureGrid';
import type { ImageSpec } from '@/components/ui/SiteImage';

export const INDOOR_PAGE = {
  lead: '온도와 습도를 일정하게 지키는 실내 보관 공간에서, 새 집으로 가기 전까지의 살림을 안전하게 맡아 둡니다.',
  description: '항온·항습 관리와 고객별 공간 분리, ADT 보안으로 운영하는 통인익스프레스 실내창고 보관이사를 안내합니다.',
  heroImage: { src: '/images/indoor/hero.jpg', alt: '통인익스프레스 실내창고 내부' },
} as const;

export const INDOOR_FEATURES = {
  label: 'INDOOR STORAGE',
  title: '살림을 맡기는 공간이기에\n환경부터 다르게 관리합니다',
  description: '계절과 날씨에 영향을 받지 않는 실내 공간에서, 가구와 가전, 의류까지 처음 상태 그대로 보관합니다.',
  items: [
    // TODO: 온·습도 관리 기준(범위)은 기존 페이지에 없음 — 확인되면 수치 추가
    { icon: Thermometer, eng: 'CLIMATE CONTROL', title: '항온·항습 관리', desc: '사계절 내내 온도와 습도를 일정하게 유지해 원목 가구와 가전, 의류의 변형과 습기 피해를 막습니다.' },
    { icon: LayoutGrid, eng: 'PRIVATE SPACE', title: '철저한 공간 분리', desc: '고객별로 보관 공간을 나누어 다른 짐과 섞이지 않게 관리합니다.' },
    { icon: ShieldCheck, eng: 'SECURITY', title: 'ADT 보안', desc: 'ADT 보안 시스템으로 출입과 보관 공간을 상시 관리합니다.' },
    { icon: UserCheck, eng: 'DEDICATED STAFF', title: '전담 인력 관리', desc: '입고부터 출고까지 담당 직원이 보관 상태를 확인하고 관리합니다.' },
  ] satisfies FeatureItem[],
} as const;

export const INDOOR_GALLERY = {
  label: 'GALLERY',
  title: '실내창고 보관 현장',
  // 사진이 늘면 번호를 추가한다 (public/images/indoor/gallery-N.jpg) — docs/image-list.md
  images: [1].map((n) => ({
    src: `/images/indoor/gallery-${n}.jpg`,
    alt: ['통인익스프레스 보관센터 건물 앞에 정차한 이사 트럭들'][n - 1] ?? `실내창고 보관 현장 ${n}`,
    label: `실내창고 보관 현장 ${n}`,
    ratio: '4/3',
  })) satisfies ImageSpec[],
} as const;
