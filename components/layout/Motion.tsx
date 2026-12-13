'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/**
 * All of the site's motion, in one place and without a library:
 * - reveals [data-r] blocks when they enter the viewport (data-in attribute), staggering the
 *   children of [data-r='s'];
 * - sets html[data-scrolled] once the page leaves the top, so the header gets its background.
 * Only toggles attributes when a threshold is crossed (never per frame or per mouse move).
 * Respects prefers-reduced-motion: nothing starts hidden.
 */
export default function Motion() {
  const path = usePathname();

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-r]:not([data-in])'));
    els.forEach((el) => {
      if (el.dataset.r === 's') {
        Array.from(el.children).forEach((c, i) => (c as HTMLElement).style.setProperty('--i', String(i)));
      }
    });
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.setAttribute('data-in', ''));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.setAttribute('data-in', '');
          io.unobserve(e.target);
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [path]);

  useEffect(() => {
    const root = document.documentElement;
    let scrolled: boolean | null = null;
    const onScroll = () => {
      const s = window.scrollY > 8;
      if (s === scrolled) return;
      scrolled = s;
      if (s) root.setAttribute('data-scrolled', '');
      else root.removeAttribute('data-scrolled');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return null;
}
