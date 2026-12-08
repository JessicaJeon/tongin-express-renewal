import { ImageIcon } from 'lucide-react';

export type ImageRatio = '1/1' | '4/3' | '3/2' | '16/9' | '3/4' | '21/9';

const RATIO_CLASS: Record<ImageRatio, string> = {
  '1/1': 'aspect-square',
  '4/3': 'aspect-[4/3]',
  '3/2': 'aspect-[3/2]',
  '16/9': 'aspect-video',
  '3/4': 'aspect-[3/4]',
  '21/9': 'aspect-[21/9]',
};

export const ratioClass = (ratio: ImageRatio) => RATIO_CLASS[ratio];

/**
 * 이미지 자리표시자 — 브랜드 색 배경 + 용도 텍스트 + 권장 비율 + 넣을 경로.
 * 서버·클라이언트 어디서나 쓸 수 있게 fs 를 쓰지 않는다 (파일 유무 판단은 SiteImage / imageExists).
 */
export default function ImagePlaceholder({
  label,
  ratio,
  src,
  className = '',
}: {
  label: string;
  ratio: ImageRatio;
  src: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={`${label} (이미지 준비 중)`}
      className={`relative flex flex-col items-center justify-center gap-2 overflow-hidden bg-gradient-to-br from-bronze-pale via-hanji-deep to-hanji p-4 text-center ${RATIO_CLASS[ratio]} ${className}`}
    >
      <div className="pointer-events-none absolute inset-3 rounded-[inherit] border border-dashed border-bronze/30" aria-hidden="true" />
      <ImageIcon className="h-6 w-6 text-bronze/60" aria-hidden="true" />
      <p className="text-[13px] font-semibold text-ink-700">{label}</p>
      <p className="break-all text-[11px] tracking-wide text-ink/40" aria-hidden="true">
        {ratio} · {src}
      </p>
    </div>
  );
}
