'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import ImagePlaceholder, { ratioClass } from '@/components/ui/ImagePlaceholder';
import type { ImageSpec } from '@/components/ui/SiteImage';

export type GalleryImage = ImageSpec & { exists: boolean };

function Visual({ image, sizes, large }: { image: GalleryImage; sizes: string; large?: boolean }) {
  if (!image.exists) {
    return <ImagePlaceholder label={image.label} ratio={image.ratio} src={image.src} className={large ? 'rounded-2xl' : ''} />;
  }
  return (
    <div className={`relative overflow-hidden ${ratioClass(image.ratio)} ${large ? 'rounded-2xl' : ''}`}>
      <Image src={image.src} alt={image.alt} fill sizes={sizes} className={large ? 'object-contain' : 'object-cover'} />
    </div>
  );
}

/** 사진 그리드 + 클릭 확대 (ESC 닫기, ←/→ 이동, 닫으면 누른 썸네일로 포커스 복귀) */
export default function GalleryGrid({ images }: { images: readonly GalleryImage[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const last = useRef<number | null>(null);

  const close = useCallback(() => setIndex(null), []);
  const move = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + images.length) % images.length)), [images.length]);

  useEffect(() => {
    if (index === null) {
      if (last.current !== null) triggers.current[last.current]?.focus({ preventScroll: true });
      return;
    }
    last.current = index;
    closeRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') move(1);
      if (e.key === 'ArrowLeft') move(-1);
      // 포커스 가두기: 대화상자 안 버튼끼리만 Tab 순환
      if (e.key === 'Tab' && dialogRef.current) {
        const f = [...dialogRef.current.querySelectorAll<HTMLButtonElement>('button')];
        const first = f[0];
        const lastEl = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', onKey);
    };
    // index 가 바뀔 때마다(이동 포함) 다시 걸지만 결과는 같다
  }, [index, close, move]);

  const current = index === null ? null : images[index];

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        {images.map((img, i) => (
          <li key={img.src} className="min-w-0">
            <button
              ref={(el) => {
                triggers.current[i] = el;
              }}
              type="button"
              onClick={() => setIndex(i)}
              className="group block w-full overflow-hidden rounded-2xl border border-ink/10 transition hover:shadow-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze"
              aria-label={`${img.alt} 크게 보기`}
            >
              <span className="block transition duration-500 group-hover:scale-[1.03]">
                <Visual image={img} sizes="(min-width: 1024px) 33vw, 50vw" />
              </span>
            </button>
          </li>
        ))}
      </ul>

      {current && index !== null && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`${current.alt} (${index + 1}/${images.length})`}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-ink-900/90 p-4 backdrop-blur-sm sm:p-10"
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <div className="w-full max-w-4xl">
            <Visual image={current} sizes="(min-width: 1024px) 896px, 100vw" large />
            <p className="mt-4 text-center text-[14px] text-white/80">
              {current.alt} <span className="ml-2 text-white/40">{index + 1} / {images.length}</span>
            </p>
          </div>
          <button ref={closeRef} type="button" onClick={close} aria-label="닫기" className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20">
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
          {images.length > 1 && (
            <>
              <button type="button" onClick={() => move(-1)} aria-label="이전 사진" className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20">
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button type="button" onClick={() => move(1)} aria-label="다음 사진" className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20">
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </>
          )}
        </div>
      )}
    </>
  );
}
