'use client';

import { useEffect, useRef, useState, type Ref } from 'react';
import { Flag, MapPin, Search } from 'lucide-react';
import Modal from '@/components/ui/Modal';
import { FORM_TEXT } from '@/content/forms/text';

/**
 * 주소 입력 + 다음(카카오) 우편번호 서비스
 * - 스크립트는 '주소 검색'을 처음 누를 때만 불러온다 (페이지 로딩 영향 없음)
 * - 새 창(window.open) 대신 화면 안 레이어로 띄운다: 모바일·팝업 차단 환경에서도 열리고 ESC·바깥 클릭으로 닫힌다
 * - 검색을 쓰지 않고 직접 입력해도 된다
 * - 한계: 포커스가 우편번호 iframe(다른 도메인) 안에 있을 때는 ESC 를 받을 수 없다 → 닫기 버튼·바깥 클릭으로 닫는다
 */
/** 2026-12 카카오 공지: t1.daumcdn.net 은 종료 예정 → t1.kakaocdn.net 사용 (2027년부터 옛 주소는 동작 안 함) */
const POSTCODE_SRC = 'https://t1.kakaocdn.net/mapjsapi/bundle/postcode/prod/postcode.v2.js';

type PostcodeData = {
  userSelectedType: 'R' | 'J';
  roadAddress: string;
  jibunAddress: string;
  autoJibunAddress?: string;
  buildingName: string;
  apartment: 'Y' | 'N';
};

type PostcodeCtor = new (opts: { oncomplete: (d: PostcodeData) => void; width?: string; height?: string; maxSuggestItems?: number; focusInput?: boolean }) => {
  embed: (el: HTMLElement, opts?: { autoClose?: boolean }) => void;
};

declare global {
  interface Window {
    daum?: { Postcode?: PostcodeCtor };
  }
}

let loader: Promise<PostcodeCtor> | null = null;

function loadPostcode(): Promise<PostcodeCtor> {
  if (window.daum?.Postcode) return Promise.resolve(window.daum.Postcode);
  loader ??= new Promise<PostcodeCtor>((resolve, reject) => {
    const s = document.createElement('script');
    s.src = POSTCODE_SRC;
    s.async = true;
    s.onload = () => (window.daum?.Postcode ? resolve(window.daum.Postcode) : reject(new Error('postcode unavailable')));
    s.onerror = () => {
      loader = null;
      s.remove();
      reject(new Error('postcode load failed'));
    };
    document.head.appendChild(s);
  });
  return loader;
}

function toAddress(d: PostcodeData): string {
  if (d.userSelectedType === 'J') return d.jibunAddress || d.autoJibunAddress || d.roadAddress;
  return d.apartment === 'Y' && d.buildingName ? `${d.roadAddress} (${d.buildingName})` : d.roadAddress;
}

type Props = {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  icon?: 'from' | 'to';
  error?: string;
  /** 오류 메시지 요소 id (여러 칸이 한 메시지를 공유할 때) */
  describedBy?: string;
  inputRef?: Ref<HTMLInputElement>;
  fieldClassName: string;
};

export default function AddressInput({ id, label, value, onChange, placeholder, icon = 'from', error, describedBy, inputRef, fieldClassName }: Props) {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<'loading' | 'ready' | 'failed'>('loading');
  const box = useRef<HTMLDivElement>(null);
  const localInput = useRef<HTMLInputElement | null>(null);
  const Icon = icon === 'to' ? Flag : MapPin;

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    setState('loading');
    loadPostcode()
      .then((Postcode) => {
        if (cancelled || !box.current) return;
        new Postcode({
          width: '100%',
          height: '100%',
          maxSuggestItems: 5,
          // 검색창 자동 포커스를 끈다: 포커스가 다른 도메인 iframe 안으로 들어가면 ESC 로 모달을 닫을 수 없어서
          focusInput: false,
          oncomplete: (d) => {
            onChange(`${toAddress(d)} `);
            setOpen(false);
            // 상세 주소(동·호수)를 바로 이어서 입력할 수 있게 커서를 끝으로
            window.setTimeout(() => {
              const el = localInput.current;
              if (!el) return;
              el.focus();
              el.setSelectionRange(el.value.length, el.value.length);
            }, 60);
          },
        }).embed(box.current, { autoClose: false });
        setState('ready');
      })
      .catch(() => !cancelled && setState('failed'));
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const setRefs = (el: HTMLInputElement | null) => {
    localInput.current = el;
    if (typeof inputRef === 'function') inputRef(el);
    else if (inputRef) (inputRef as { current: HTMLInputElement | null }).current = el;
  };

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[13px] font-semibold">
        {label} <span className="text-bronze">*</span>
      </label>
      <div className="flex gap-2">
        <div className="relative min-w-0 flex-1">
          <Icon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/30" aria-hidden="true" />
          <input
            ref={setRefs}
            id={id}
            required
            value={value}
            onChange={(e) => onChange(e.target.value)}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            autoComplete="off"
            maxLength={200}
            className={`${fieldClassName} py-3 pl-10 pr-3${error ? ' err' : ''}`}
            placeholder={placeholder}
          />
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          onPointerEnter={() => void loadPostcode().catch(() => undefined)}
          aria-haspopup="dialog"
          aria-label={FORM_TEXT.addressSearchLabel(label)}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-ink/15 bg-white px-3.5 text-[13px] font-semibold transition hover:border-ink"
        >
          <Search className="h-4 w-4" aria-hidden="true" />
          <span className="hidden min-[400px]:inline">{FORM_TEXT.addressSearch}</span>
        </button>
      </div>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={`${label} ${FORM_TEXT.addressModalTitle}`}
        closeLabel={FORM_TEXT.close}
        bodyClassName="px-4 pb-4 sm:px-6 sm:pb-6"
      >
        {state === 'loading' && <p className="px-2 py-3 text-[13px] text-ink/65">{FORM_TEXT.addressLoading}</p>}
        {state === 'failed' ? (
          <p role="alert" className="px-2 py-3 text-[13px] text-red-600">
            {FORM_TEXT.addressLoadFail}
          </p>
        ) : (
          <div ref={box} className="h-[470px] overflow-hidden rounded-xl border border-ink/10" />
        )}
        <p className="mt-3 px-1 text-[12px] text-ink/65">{FORM_TEXT.addressHint}</p>
      </Modal>
    </div>
  );
}
