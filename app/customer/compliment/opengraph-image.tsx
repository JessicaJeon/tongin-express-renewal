import { OG_CONTENT_TYPE, OG_SIZE, ogPageAlt, renderOgImage } from '@/lib/og';

const PATH = '/customer/compliment';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = ogPageAlt(PATH);

export default function Image() {
  return renderOgImage(PATH);
}
