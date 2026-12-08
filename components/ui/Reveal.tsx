'use client';

import type { CSSProperties, ElementType, ReactNode } from 'react';
import { useReveal } from '@/hooks/useReveal';

type RevealProps = {
  /** 렌더링할 태그 (기본 div) */
  as?: ElementType;
  /** transition-delay (초). 원본 style="transition-delay:.15s" */
  delay?: number;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  id?: string;
  'aria-label'?: string;
};

/** 스크롤해서 보이면 아래에서 떠오르며 나타남 (globals.css .reveal → .reveal.in) */
export default function Reveal({ as: Tag = 'div', delay, className, style, children, ...rest }: RevealProps) {
  const { ref, inView } = useReveal<HTMLElement>();
  return (
    <Tag
      ref={ref}
      className={`reveal${inView ? ' in' : ''}${className ? ` ${className}` : ''}`}
      style={delay ? { transitionDelay: `${delay}s`, ...style } : style}
      {...rest}
    >
      {children}
    </Tag>
  );
}
