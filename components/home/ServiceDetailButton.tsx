'use client';

import type { ReactNode } from 'react';
import { emitHomeEvent } from '@/lib/events';
import type { ServiceModalKey } from '@/lib/estimate/data';

/** 서비스 카드의 view detail ↗ — 클릭 시 ServiceModal 열기 (원본 data-open-modal) */
export default function ServiceDetailButton({
  modal,
  className,
  children,
}: {
  modal: ServiceModalKey;
  className?: string;
  children: ReactNode;
}) {
  return (
    <button type="button" className={className} onClick={() => emitHomeEvent('open-service-modal', modal)}>
      {children}
    </button>
  );
}
