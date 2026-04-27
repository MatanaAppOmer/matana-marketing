'use client';

import type { AnchorHTMLAttributes, ReactNode } from 'react';

interface Props extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  location: string;
  children: ReactNode;
}

// TODO: replace console.log with your analytics provider when ready
// GA4:     window.gtag?.('event', 'cta_click', { type: 'book_intro', location })
// PostHog: posthog?.capture('cta_click', { type: 'book_intro', location })
// Custom:  fetch('/api/analytics', { method: 'POST', body: JSON.stringify({ type: 'book_intro', location }) })

export default function IntroLink({ href, location, children, className, ...props }: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Book a quick intro call with MATANA"
      onClick={() =>
        console.log('[Analytics] CTA clicked', { type: 'book_intro', location })
      }
      className={className}
      {...props}
    >
      {children}
    </a>
  );
}
