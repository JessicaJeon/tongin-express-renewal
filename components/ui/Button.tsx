import Link from 'next/link';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import PhoneLink from '@/components/ui/PhoneLink';
import { phoneFromHref } from '@/lib/company';

/**
 * 버튼 — CLAUDE.md 2장 버튼 스타일 (모두 rounded-full · font-semibold)
 * - primary: 브론즈 (견적·신청 등 핵심 전환)
 * - dark: 먹색 (다음·상세)
 * - outline: 밝은 배경용 테두리
 * - outlineDark: 어두운 배경용 테두리
 * 크기(padding·글자 크기)는 원본마다 달라서 className으로 지정한다.
 */
export type ButtonVariant = 'primary' | 'dark' | 'outline' | 'outlineDark';

const VARIANT: Record<ButtonVariant, string> = {
  primary: 'bg-bronze text-white shadow-glow hover:bg-bronze-dark',
  dark: 'bg-ink text-white hover:bg-ink-800',
  outline: 'border border-ink/15 hover:border-ink',
  outlineDark: 'border border-white/20 bg-white/5 text-white hover:bg-white/10',
};

export function buttonClass(variant: ButtonVariant, { block = false, className = '' } = {}) {
  const layout = block ? 'flex w-full' : 'inline-flex';
  return `${layout} items-center justify-center gap-2 rounded-full font-semibold transition ${VARIANT[variant]} ${className}`.trim();
}

type CommonProps = {
  variant?: ButtonVariant;
  /** 가로 꽉 채우기 (flex w-full) */
  block?: boolean;
  className?: string;
  children: ReactNode;
};

type LinkButtonProps = CommonProps & { href: string; external?: boolean };
type NativeButtonProps = CommonProps & { href?: undefined } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'>;

export default function Button(props: LinkButtonProps | NativeButtonProps) {
  const { variant = 'primary', block, className, children } = props;
  const cls = buttonClass(variant, { block, className });

  if (props.href !== undefined) {
    // 전화 링크는 PhoneLink (PC 에서는 번호 복사 팝오버)
    if (props.href.startsWith('tel:')) {
      return (
        <PhoneLink phone={phoneFromHref(props.href)} className={cls}>
          {children}
        </PhoneLink>
      );
    }
    if (props.external) {
      return (
        <a href={props.href} target="_blank" rel="noopener" className={cls}>
          {children}
        </a>
      );
    }
    return (
      <Link href={props.href} className={cls}>
        {children}
      </Link>
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { variant: _v, block: _b, className: _c, children: _ch, href: _h, ...rest } = props;
  return (
    <button type="button" {...rest} className={cls}>
      {children}
    </button>
  );
}
