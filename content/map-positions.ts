/**
 * 가맹점 지도 — 배경 이미지와 시·도 표시 위치 (이 파일 한 곳에서만 관리)
 *
 * - 위치(x, y)는 배경 이미지 기준 % (왼쪽 위 0,0 → 오른쪽 아래 100,100). 화면 크기가 바뀌어도 같은 자리에 온다.
 * - 지도 이미지를 바꾸면 src·width·height 를 고치고, 개발 서버(npm run dev)의 '위치 조정 모드'로
 *   이미지를 클릭해 나온 좌표를 아래 SIDO_POSITIONS 에 옮겨 적는다.
 *
 * TODO: 지점 정보를 뺀 정식 배경 지도(public/images/franchise-map-base.jpg)를 받으면 교체.
 *       지금은 기존 '지방 가맹점 현황' 이미지에서 한반도만 잘라 지점 상자를 지운 임시 이미지.
 */
import type { Sido } from '@/content/regions';

export const FRANCHISE_MAP = {
  src: '/images/franchise-map-temp.jpg',
  width: 680,
  height: 1200,
  alt: '대한민국 시·도 지도',
  /** 임시 이미지 여부 — 정식 배경으로 바꾸면 false */
  temporary: true,
} as const;

export const SIDO_POSITIONS: Record<Sido, { x: number; y: number }> = {
  서울: { x: 28.5, y: 20.8 },
  인천: { x: 15.5, y: 26.5 },
  경기: { x: 38.5, y: 28.2 },
  강원: { x: 53.5, y: 15.5 },
  충북: { x: 46.5, y: 31.5 },
  충남: { x: 20.5, y: 37.5 },
  세종: { x: 34.5, y: 38.2 },
  대전: { x: 38.5, y: 41.8 },
  전북: { x: 31.0, y: 51.5 },
  광주: { x: 21.0, y: 59.8 },
  전남: { x: 33.0, y: 64.5 },
  경북: { x: 68.5, y: 37.5 },
  대구: { x: 63.0, y: 48.8 },
  울산: { x: 80.0, y: 53.0 },
  경남: { x: 54.0, y: 56.5 },
  부산: { x: 75.0, y: 59.5 },
  제주: { x: 17.0, y: 89.5 },
};
