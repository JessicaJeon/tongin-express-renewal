'use client';

import { useEffect, useId, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

type Props = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  /** 닫기 버튼 aria-label */
  closeLabel?: string;
  /** 본문 영역 클래스 (기본 여백 대신) */
  bodyClassName?: string;
  /** 패널 최대 폭 */
  widthClassName?: string;
};

/**
 * 모달 — 네이티브 <dialog>.showModal() 사용
 * 포커스 가두기·ESC 닫기·배경 비활성화는 브라우저가 처리하고, 닫힐 때 연 버튼으로 포커스를 돌려준다.
 */
export default function Modal({ open, onClose, title, children, closeLabel = '닫기', bodyClassName = 'px-6 pb-6 sm:px-8 sm:pb-8', widthClassName = 'max-w-lg' }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const titleId = useId();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      opener.current = document.activeElement as HTMLElement | null;
      d.showModal();
      document.documentElement.style.overflow = 'hidden';
    } else if (!open && d.open) {
      d.close();
    }
  }, [open]);

  useEffect(
    () => () => {
      document.documentElement.style.overflow = '';
    },
    [],
  );

  const handleClose = () => {
    document.documentElement.style.overflow = '';
    opener.current?.focus({ preventScroll: true });
    onClose();
  };

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={handleClose}
      onClick={(e) => {
        // 바깥(배경) 클릭 시 닫기
        if (e.target === ref.current) ref.current?.close();
      }}
      className={`m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] ${widthClassName} overflow-hidden rounded-3xl bg-white p-0 text-ink shadow-soft backdrop:bg-ink/60 backdrop:backdrop-blur-sm`}
    >
      {open && (
        <div className="flex max-h-[calc(100dvh-2rem)] flex-col">
          <div className="flex items-center justify-between gap-4 px-6 pb-4 pt-6 sm:px-8 sm:pt-7">
            <h2 id={titleId} className="font-serif text-xl font-bold">
              {title}
            </h2>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              aria-label={closeLabel}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-ink/10 transition hover:border-ink"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <div className={`min-h-0 flex-1 overflow-y-auto ${bodyClassName}`}>{children}</div>
        </div>
      )}
    </dialog>
  );
}
