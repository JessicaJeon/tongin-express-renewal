'use client';

import { useEffect, useState } from 'react';

/** window.scrollY 가 threshold(px)를 넘었는지. 헤더 .scrolled 전환 (원본 onScroll, 40px) */
export function useScrolled(threshold = 40) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);

  return scrolled;
}
