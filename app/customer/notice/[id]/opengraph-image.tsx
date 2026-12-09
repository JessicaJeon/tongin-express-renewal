import { OG_CONTENT_TYPE, OG_SIZE, ogPageAlt, renderOgImage } from '@/lib/og';

// 상세 글은 목록 페이지 이미지를 함께 쓴다 (게시글에 대표 사진이 있으면 page 의 openGraph.images 가 우선)
const PATH = '/customer/notice';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = ogPageAlt(PATH);

export default function Image() {
  return renderOgImage(PATH);
}
