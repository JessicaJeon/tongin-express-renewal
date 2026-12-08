'use client';

import { Suspense, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { isPathActive, type NavItem, type NavPage } from '@/lib/nav';

type Props = {
  item: NavItem | NavPage;
  /** active 여부를 받아 렌더링 */
  children: (active: boolean) => ReactNode;
};

function IsActiveInner({ item, children }: Props) {
  const pathname = usePathname();
  return <>{children(isPathActive(pathname, item))}</>;
}

/**
 * 현재 페이지 메뉴 활성 표시.
 * usePathname 은 이 작은 컴포넌트에서만 읽고 <Suspense>로 감싼다 (CLAUDE.md 캐시·렌더링 규칙).
 * 경로를 미리 알 수 없는 동적 경로에서는 fallback(비활성 상태와 같은 마크업)이 프리렌더된다.
 */
export default function IsActive({ item, children }: Props) {
  return (
    <Suspense fallback={children(false)}>
      <IsActiveInner item={item}>{children}</IsActiveInner>
    </Suspense>
  );
}
