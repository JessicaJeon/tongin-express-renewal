'use client';

import { useEffect, useRef } from 'react';
import { homeEventType, type HomeEventMap, type HomeEventName } from '@/lib/events';

/** lib/events.ts 의 홈 이벤트 구독 */
export function useHomeEvent<K extends HomeEventName>(name: K, handler: (detail: HomeEventMap[K]) => void) {
  const ref = useRef(handler);
  useEffect(() => {
    ref.current = handler;
  });

  useEffect(() => {
    const type = homeEventType(name);
    const listener = (e: Event) => ref.current((e as CustomEvent<HomeEventMap[K]>).detail);
    window.addEventListener(type, listener);
    return () => window.removeEventListener(type, listener);
  }, [name]);
}
