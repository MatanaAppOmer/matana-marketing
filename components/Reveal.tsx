'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/**
 * Lightweight scroll-reveal wrapper.
 *
 * - Uses IntersectionObserver to trigger a CSS fade-in-up animation
 *   when the element enters the viewport.
 * - Elements already visible on mount are left unanimated (no jarring flash).
 * - Fully respects `prefers-reduced-motion`.
 * - Zero external dependencies — pure CSS animation via globals.css.
 */
export default function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  /** Animation start delay in ms — use for stagger effects */
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Honour user preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Skip animation if element is already in view on mount (above the fold)
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) return;

    // Start hidden — only set after mount so SSR HTML is visible
    el.style.opacity = '0';

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = '';
          el.style.animationDelay = `${delay}ms`;
          el.classList.add('anim-fade-in-up');
          observer.disconnect();
        }
      },
      { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(el);

    // Safety net: if Safari restores the page from its back/forward cache,
    // show the element rather than risk leaving it invisible.
    const show = () => {
      observer.disconnect();
      el.style.opacity = '';
    };
    const onPageShow = (e: PageTransitionEvent) => { if (e.persisted) show(); };
    window.addEventListener('pageshow', onPageShow);

    return () => {
      observer.disconnect();
      window.removeEventListener('pageshow', onPageShow);
    };
  }, [delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
