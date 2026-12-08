'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * 화면에 들어오면 1회 true (원본 revealIO: threshold .12, rootMargin 0 0 -40px 0)
 * prefers-reduced-motion 은 CSS(.reveal 즉시 표시)에서 처리
 */
export function useReveal<T extends Element>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setInView(true);
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return { ref, inView };
}
