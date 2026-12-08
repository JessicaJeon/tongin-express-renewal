import type { ReactNode } from 'react';
import Reveal from '@/components/ui/Reveal';
import SectionTitle from '@/components/ui/SectionTitle';

/** 섹션 배경 — 홈처럼 hanji-texture ↔ bg-white ↔ hero-bg(다크)를 번갈아 쓴다 */
export type SectionTone = 'hanji' | 'white' | 'dark';

export type SectionHeading = {
  /** 영문 대문자 라벨 (예: OUR STORY) */
  label?: string;
  title?: string;
  description?: string;
};

export type SectionBaseProps = SectionHeading & {
  id?: string;
  tone?: SectionTone;
  align?: 'left' | 'center';
};

const TONE: Record<SectionTone, string> = {
  hanji: 'hanji-texture',
  white: 'bg-white',
  dark: 'hero-bg relative overflow-hidden text-white',
};

/**
 * 서브페이지 섹션 공통 틀 — 여백 py-20 lg:py-28, 라벨 + 명조 제목(SectionTitle), Reveal.
 * id 가 있으면 TabNav 앵커 대상. 고정 헤더(76px) + 고정 탭(약 56px)에 가리지 않게 scroll-mt 를 더한다.
 */
export default function Section({
  id,
  tone = 'white',
  align = 'left',
  label,
  title,
  description,
  children,
  className = '',
}: SectionBaseProps & { children: ReactNode; className?: string }) {
  const dark = tone === 'dark';
  return (
    <section id={id} className={`${TONE[tone]} ${id ? 'scroll-mt-14' : ''} ${className}`.trim()}>
      {dark && <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden="true" />}
      <div className="relative mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
        {title && (
          <Reveal className={align === 'center' ? 'mx-auto mb-12 max-w-2xl lg:mb-14' : 'mb-12 max-w-3xl lg:mb-14'}>
            <SectionTitle
              label={label ?? ''}
              title={title}
              align={align}
              tone={dark ? 'dark' : 'light'}
              description={description}
              descriptionClassName={`mt-4 text-[15px] leading-relaxed ${dark ? 'text-white/65' : 'text-ink-700/80'}`}
            />
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}
