import Image from 'next/image';
import logoColor from '@/public/images/logo.svg';
import logoWhite from '@/public/images/logo-white.svg';

type LogoVariant = 'color' | 'white' | 'auto';

type LogoProps = {
  /**
   * color: 밝은 배경용(logo.svg) · white: 어두운 배경용(logo-white.svg)
   * auto: 헤더 전용 — 기본은 white, #header.scrolled 상태면 color (globals.css .logo-on-*)
   */
  variant?: LogoVariant;
  /** 표시 높이(px). 너비는 SVG viewBox 비율(650:215)로 자동 */
  height?: number;
  priority?: boolean;
  className?: string;
};

const ALT = '통인익스프레스';

function LogoImage({
  src,
  height,
  priority,
  className,
}: {
  src: typeof logoColor;
  height: number;
  priority?: boolean;
  className?: string;
}) {
  const width = Math.round((src.width / src.height) * height);
  return (
    <Image
      src={src}
      alt={ALT}
      width={width}
      height={height}
      priority={priority}
      className={`max-w-none ${className ?? ''}`}
      style={{ height, width: 'auto' }}
    />
  );
}

export default function Logo({ variant = 'color', height = 40, priority, className }: LogoProps) {
  if (variant === 'auto') {
    return (
      <span className={`inline-flex ${className ?? ''}`}>
        <LogoImage src={logoWhite} height={height} priority={priority} className="logo-on-dark" />
        <LogoImage src={logoColor} height={height} priority={priority} className="logo-on-light" />
      </span>
    );
  }
  return (
    <LogoImage
      src={variant === 'white' ? logoWhite : logoColor}
      height={height}
      priority={priority}
      className={className}
    />
  );
}
