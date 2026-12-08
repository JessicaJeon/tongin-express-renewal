import Reveal from '@/components/ui/Reveal';
import { imageExists, type ImageSpec } from '@/components/ui/SiteImage';
import GalleryGrid from './GalleryGrid';
import Section, { type SectionBaseProps } from './Section';

export type ImageGalleryProps = SectionBaseProps & { images: readonly ImageSpec[] };

/** 사진 그리드 (클릭 확대). 파일 유무는 빌드 때 서버에서 판단해 넘긴다 */
export default function ImageGallery({ images, tone = 'white', ...heading }: ImageGalleryProps) {
  const withState = images.map((img) => ({ ...img, exists: imageExists(img.src) }));
  return (
    <Section tone={tone} {...heading}>
      <Reveal>
        <GalleryGrid images={withState} />
      </Reveal>
    </Section>
  );
}
