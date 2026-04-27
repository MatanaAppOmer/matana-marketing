import Reveal from "@/components/Reveal";
import PilotButton from "@/components/PilotButton";
import IntroLink from "@/components/IntroLink";
import { INTRO_CALL_URL } from "@/lib/cta";

const featureGroups = [
  {
    label: "Core platform",
    items: [
      "Employee mobile app (iOS & Android)",
      "HR / EX manager dashboard",
      "Up to 3 admin users",
    ],
  },
  {
    label: "Employee value",
    items: [
      "Gifts & automated delivery",
      "Perks catalog & redemption",
      "Events management & RSVPs",
    ],
  },
  {
    label: "Engagement & finance",
    items: [
      "Clubs & community features",
      "Employee wallet",
      "Budget control & reporting",
    ],
  },
];

function CheckIcon({ className = "text-violet-600" }: { className?: string }) {
  return (
    <svg
      className={`w-4 h-4 shrink-0 mt-0.5 ${className}`}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      strokeWidth={2.5}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

export default function Pricing() {
  return (
    <section className="py-24 bg-slate-50 border-y border-slate-200" id="pricing">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <Reveal>
          <div className="text-center max-w-xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 bg-violet-50 border border-violet-200 rounded-full px-4 py-1.5 mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-violet-500" />
              <span className="text-violet-700 text-sm font-medium">Pricing</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight mb-4">
              Simple pricing for growing companies
            </h2>
            <p className="text-base text-violet-700 font-medium mb-3">
              Start small, validate value quickly, and scale with your company.
            </p>
            <p className="text-lg text-slate-500 leading-relaxed">
              One plan. Everything included. Predictable monthly cost with no surprises.
            </p>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="max-w-5xl mx-auto grid lg:grid-cols-5 gap-6 items-start">

            {/* ── Standard plan card ─────────────────── (3 cols) ── */}
            <div className="lg:col-span-3 relative bg-white rounded-3xl border-2 border-violet-200 shadow-xl overflow-hidden">
              {/* Most popular badge */}
              <div className="absolute top-5 right-5 z-10">
                <span className="inline-flex items-center gap-1.5 bg-gradient-to-r from-violet-600 to-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md shadow-violet-500/30">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  Most Popular
                </span>
              </div>
              {/* Top gradient accent */}
              <div className="h-1.5 bg-gradient-to-r from-violet-600 to-blue-600" />

              <div className="p-8">
                {/* Plan label */}
                <div className="inline-flex items-center gap-2 bg-violet-50 border border-violet-200 rounded-full px-3 py-1 mb-6">
                  <div className="w-1.5 h-1.5 rounded-full bg-violet-500" />
                  <span className="text-violet-700 text-xs font-bold uppercase tracking-wide">
                    Standard Plan
                  </span>
                </div>

                {/* Price */}
                <div className="flex items-end gap-2.5 mb-1">
                  <span className="text-7xl font-bold text-slate-900 leading-none">
                    $5
                  </span>
                  <div className="mb-2.5 leading-tight">
                    <div className="text-slate-500 text-sm font-medium">
                      per employee
                    </div>
                    <div className="text-slate-400 text-sm">/ month</div>
                  </div>
                </div>

                <p className="text-slate-400 text-sm mb-8">
                  Billed monthly. Cancel any time.
                </p>

                {/* Feature groups */}
                <div className="grid sm:grid-cols-3 gap-6 mb-8 pt-6 border-t border-slate-100">
                  {featureGroups.map((group) => (
                    <div key={group.label}>
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                        {group.label}
                      </div>
                      <ul className="space-y-2.5">
                        {group.items.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <CheckIcon />
                            <span className="text-slate-600 text-sm leading-snug">
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <PilotButton className="w-full justify-center" analyticsLocation="pricing">
                  Start a free pilot
                </PilotButton>
              </div>
            </div>

            {/* ── Right column ─────────────────────── (2 cols) ── */}
            <div className="lg:col-span-2 flex flex-col gap-5">

              {/* What you get summary */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">
                  Everything included
                </div>
                <ul className="space-y-3">
                  {[
                    "Employee mobile app",
                    "HR / EX dashboard",
                    "Gifts & wallet",
                    "Perks catalog",
                    "Events & clubs",
                    "Budget tools",
                    "3 admin users",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <CheckIcon className="text-emerald-500" />
                      <span className="text-slate-700 text-sm font-medium">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Enterprise card */}
              <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 text-white">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                  Enterprise
                </div>
                <h3 className="text-lg font-bold text-white mb-2">
                  1,000+ employees?
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-5">
                  Custom pricing, dedicated support, SSO, advanced reporting, and
                  more.
                </p>
                <IntroLink
                  href={INTRO_CALL_URL}
                  location="pricing_enterprise"
                  aria-label="Book a quick intro call with MATANA for enterprise pricing"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 transition-colors rounded-xl px-5 py-3 border border-white/20"
                >
                  Book a quick intro
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </IntroLink>
              </div>

              {/* Trust line */}
              <div className="text-center text-xs text-slate-400 flex items-center justify-center gap-2">
                <svg
                  className="w-3.5 h-3.5 text-slate-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
                  />
                </svg>
                No long-term contracts. Cancel any time.
              </div>
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  );
}
