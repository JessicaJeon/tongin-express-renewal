import { existsSync } from 'node:fs';
import path from 'node:path';
import Image from 'next/image';
import ImagePlaceholder, { ratioClass, type ImageRatio } from './ImagePlaceholder';

/** 콘텐츠 데이터에 쓰는 이미지 정보 — src 는 public 기준 경로 (/images/[slug]/파일) */
export type ImageSpec = {
  src: string;
  alt: string;
  /** 자리표시자에 보일 용도 (예: "인사동 통인가게 옛 사진") */
  label: string;
  ratio: ImageRatio;
};

/**
 * public/images 안에 실제 파일이 있는지 (빌드 때 판단).
 * 경로를 public/images 로 고정해 빌드 추적 범위를 좁힌다.
 */
export function imageExists(src: string): boolean {
  if (!src.startsWith('/images/')) return false;
  return existsSync(path.join(process.cwd(), 'public', 'images', ...src.slice('/images/'.length).split('/')));
}

/**
 * 사이트 이미지 — 파일이 있으면 next/image, 없으면 자리표시자.
 * 나중에 같은 경로로 사진만 넣으면 코드 수정 없이 바뀐다.
 */
export default function SiteImage({
  image,
  sizes,
  className = '',
  priority,
}: {
  image: ImageSpec;
  /** next/image sizes (예: "(min-width: 1024px) 50vw, 100vw") */
  sizes: string;
  className?: string;
  priority?: boolean;
}) {
  if (!imageExists(image.src)) {
    return <ImagePlaceholder label={image.label} ratio={image.ratio} src={image.src} className={className} />;
  }
  return (
    <div className={`relative overflow-hidden ${ratioClass(image.ratio)} ${className}`}>
      <Image src={image.src} alt={image.alt} fill sizes={sizes} priority={priority} className="object-cover" />
    </div>
  );
}
