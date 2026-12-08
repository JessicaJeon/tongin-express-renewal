'use client';

import { useCountUp } from '@/hooks/useCountUp';

/** 지표 숫자 카운트업 (원본 .counter[data-to]) */
export default function CountUp({ to, className }: { to: number; className?: string }) {
  const { ref, value } = useCountUp<HTMLSpanElement>(to);
  return (
    <span ref={ref} className={className}>
      {value.toLocaleString('ko-KR')}
    </span>
  );
}
