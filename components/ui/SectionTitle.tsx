import type { ReactNode } from 'react';

type SectionTitleProps = {
  /** 영문 대문자 라벨 (예: OUR SERVICES) */
  label: string;
  /** 라벨 앞 아이콘 (예: 견적기 cpu 아이콘) */
  labelIcon?: ReactNode;
  title: ReactNode;
  /** 제목 아래 설명 */
  description?: ReactNode;
  as?: 'h2' | 'h3';
  align?: 'left' | 'center';
  /** dark: 어두운 배경 (라벨 bronze-light) */
  tone?: 'light' | 'dark';
  /** 제목 크기 등 원본과 다른 경우 덮어쓰기 */
  titleClassName?: string;
  descriptionClassName?: string;
  className?: string;
};

/** 섹션 라벨 + 명조 제목 (CLAUDE.md 2장 타이포그래피) */
export default function SectionTitle({
  label,
  labelIcon,
  title,
  description,
  as: Heading = 'h2',
  align = 'left',
  tone = 'light',
  // sm:leading-10 — 원본(Tailwind v3)은 sm:text-4xl 이 줄간격 2.5rem 을 함께 적용. v4에서 같은 화면이 되도록 명시
  titleClassName = 'whitespace-pre-line font-serif text-3xl font-bold leading-snug sm:text-4xl sm:leading-10',
  descriptionClassName,
  className,
}: SectionTitleProps) {
  const labelColor = tone === 'dark' ? 'text-bronze-light' : 'text-bronze';
  return (
    <div className={`${align === 'center' ? 'text-center' : ''} ${className ?? ''}`.trim() || undefined}>
      <p className={`mb-3 ${labelIcon ? 'flex items-center gap-2 ' : ''}text-xs font-semibold tracking-[0.25em] ${labelColor}`}>
        {labelIcon}
        {label}
      </p>
      <Heading className={titleClassName}>{title}</Heading>
      {description && <p className={descriptionClassName}>{description}</p>}
    </div>
  );
}
