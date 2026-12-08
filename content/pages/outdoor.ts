/**
 * /outdoor 실외창고 콘텐츠
 * - 기존 페이지는 이미지 중심. 확인된 텍스트는 '찾아오시는 길' 주소(하남시 광암동 263-3)뿐
 * - 컨테이너 규격·수량·요금·기간은 기존 페이지에 없음 → 쓰지 않음
 * - 기존 이미지 alt 에 "실외창고 항온항습 사진"이 있으나 실외 컨테이너의 항온·항습 여부가 불분명해 특징으로 쓰지 않음 (TODO 확인)
 * - 이미지: public/images/outdoor/ (파일이 없으면 자리표시자)
 */
import { Boxes, Container, LayoutGrid, MapPin, Phone, Truck } from 'lucide-react';
import type { FeatureItem } from '@/components/sections/FeatureGrid';
import type { InfoAction, InfoRow } from '@/components/sections/InfoPanel';
import type { ImageSpec } from '@/components/ui/SiteImage';
import { COMPANY, WAREHOUSES } from '@/lib/company';

export const OUTDOOR_PAGE = {
  lead: '대형 컨테이너 단위로 넉넉하게. 장기 보관이나 많은 짐도 합리적으로 맡기실 수 있는 실외 보관 공간입니다.',
  description: '대형 컨테이너로 장기·대량 보관을 해결하는 통인익스프레스 실외창고 보관이사와 하남 보관센터 위치를 안내합니다.',
  heroImage: { src: '/images/outdoor/hero.jpg', alt: '통인익스프레스 실외창고 컨테이너 전경' },
} as const;

export const OUTDOOR_FEATURES = {
  label: 'OUTDOOR STORAGE',
  title: '많은 짐, 긴 기간에도\n여유 있게 보관합니다',
  description: '집 한 채의 살림이나 기업의 집기처럼 부피가 큰 짐을 컨테이너 단위로 보관합니다.',
  items: [
    // TODO: 컨테이너 규격(ft)·보유 수량은 기존 페이지에 없음 — 확인되면 추가
    { icon: Container, eng: 'LARGE CONTAINER', title: '대형 컨테이너 보관', desc: '부피가 큰 가구와 많은 짐도 컨테이너 단위로 한 번에 보관합니다.' },
    { icon: LayoutGrid, eng: 'PRIVATE SPACE', title: '고객별 공간 분리', desc: '컨테이너를 고객별로 나누어 사용해 다른 짐과 섞이지 않습니다.' },
    { icon: Boxes, eng: 'LONG-TERM · BULK', title: '장기·대량 보관', desc: '해외 체류나 리모델링처럼 보관 기간이 길거나 짐이 많을 때 알맞습니다.' },
    { icon: Truck, eng: 'DIRECT TRANSPORT', title: '전용 차량 입출고', desc: '포장부터 입고, 출고 후 새 집 배송까지 전담팀이 직접 운송합니다.' },
  ] satisfies FeatureItem[],
} as const;

export const OUTDOOR_GALLERY = {
  label: 'GALLERY',
  title: '실외창고 보관 현장',
  images: [
    { src: '/images/outdoor/gallery-1.jpg', alt: '실외창고 컨테이너 전경', label: '실외창고 컨테이너 전경', ratio: '4/3' },
    { src: '/images/outdoor/gallery-2.jpg', alt: '실외창고 고객별 공간 분리 모습', label: '실외창고 공간 분리', ratio: '4/3' },
    { src: '/images/outdoor/gallery-3.jpg', alt: '실외창고 컨테이너 내부 보관 모습', label: '실외창고 내부 보관', ratio: '4/3' },
  ] satisfies ImageSpec[],
} as const;

export const OUTDOOR_LOCATION = {
  label: 'LOCATION',
  title: '찾아오시는 길',
  rows: [
    { icon: MapPin, label: WAREHOUSES.outdoor.name, value: WAREHOUSES.outdoor.address },
    { icon: Phone, label: '보관 상담', value: COMPANY.phone, href: COMPANY.phoneHref },
  ] satisfies InfoRow[],
  actions: [{ label: '카카오맵에서 보기', href: WAREHOUSES.outdoor.mapUrl, external: true }] satisfies InfoAction[],
} as const;
