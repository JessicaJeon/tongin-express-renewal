import type { CSSProperties, ElementType, ReactNode } from 'react';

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

/**
 * 스크롤해서 보이면 아래에서 떠오르며 나타남 (globals.css .reveal → .reveal[data-in])
 * 보임 처리는 components/layout/RevealScript.tsx 의 인라인 스크립트가 한다 —
 * React(자바스크립트 번들) 로딩을 기다리지 않아 첫 화면 글자가 늦게 뜨지 않는다 (LCP).
 * data-in 은 React 가 다루지 않는 속성이라 다시 그려져도 지워지지 않는다.
 */
export default function Reveal({ as: Tag = 'div', delay, className, style, children, ...rest }: RevealProps) {
  return (
    <Tag
      className={`reveal${className ? ` ${className}` : ''}`}
      style={delay ? { transitionDelay: `${delay}s`, ...style } : style}
      suppressHydrationWarning
      {...rest}
    >
      {children}
    </Tag>
  );
}
