'use client';

import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type PilotButtonVariant = 'primary' | 'outline' | 'ghost' | 'white' | 'text';
export type PilotButtonSize = 'sm' | 'md' | 'lg';

const VARIANT_CLS: Record<PilotButtonVariant, string> = {
  primary: 'bg-gradient-to-r from-violet-600 to-blue-600 text-white hover:brightness-110 shadow-lg shadow-violet-500/25',
  outline:  'bg-white text-slate-700 border border-slate-200 hover:border-violet-300 hover:bg-violet-50/50 hover:text-violet-700',
  ghost:    'bg-transparent text-white border-2 border-white/50 hover:border-white hover:bg-white/10',
  white:    'bg-white text-violet-700 font-bold hover:brightness-105 shadow-xl shadow-black/20',
  text:     'text-violet-600 hover:text-violet-700',
};

const SIZE_CLS: Record<PilotButtonSize, string> = {
  sm: 'text-sm px-5 py-2.5 rounded-lg',
  md: 'text-base px-7 py-3.5 rounded-xl',
  lg: 'text-base px-9 py-4 rounded-xl',
};

export function openPilotForm() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('open-pilot-form'));
  }
}

// TODO: replace console.log with your analytics provider when ready
// GA4:     window.gtag?.('event', 'cta_click', { type: 'start_pilot', location })
// PostHog: posthog?.capture('cta_click', { type: 'start_pilot', location })
// Custom:  fetch('/api/analytics', { method: 'POST', body: JSON.stringify({ type: 'start_pilot', location }) })

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: PilotButtonVariant;
  size?: PilotButtonSize;
  /** Pass a location string (e.g. "hero", "navbar") to enable click analytics */
  analyticsLocation?: string;
  children: ReactNode;
}

export default function PilotButton({
  variant = 'primary',
  size = 'md',
  className = '',
  analyticsLocation,
  children,
  ...props
}: Props) {
  function handleClick() {
    if (analyticsLocation) {
      console.log('[Analytics] CTA clicked', { type: 'start_pilot', location: analyticsLocation });
    }
    openPilotForm();
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={[
        'inline-flex items-center justify-center font-semibold transition-all cursor-pointer',
        VARIANT_CLS[variant],
        SIZE_CLS[size],
        className,
      ].join(' ')}
      {...props}
    >
      {children}
    </button>
  );
}
