import Reveal from "@/components/Reveal";

const before = [
  "Gifts tracked in a spreadsheet",
  "Budgets managed over email",
  "Perks nobody knows about",
  "Events RSVPed through WhatsApp",
  "No visibility across programs",
  "Hours of manual admin every week",
];

const after = [
  "Gifts sent from the dashboard in seconds",
  "Real-time budget tracking, zero surprises",
  "Perks employees discover and redeem in the app",
  "Events published with one-tap RSVP",
  "Full engagement analytics at a glance",
  "Automation handles the repetitive work",
];

export default function BeforeAfter() {
  return (
    <section className="py-24 bg-slate-50 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 bg-violet-50 border border-violet-200 rounded-full px-4 py-1.5 mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-violet-500" />
              <span className="text-violet-700 text-sm font-medium">The difference MATANA makes</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight mb-5">
              Before vs.{" "}
              <span className="bg-gradient-to-r from-violet-600 to-blue-600 bg-clip-text text-transparent">
                After MATANA
              </span>
            </h2>
            <p className="text-lg text-slate-500 leading-relaxed">
              The same HR team. The same budget. A completely different employee experience.
            </p>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-6 max-w-5xl mx-auto">

          {/* Before column */}
          <Reveal delay={0}>
            <div className="rounded-3xl border border-red-200 bg-red-50/60 p-8 h-full">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-full bg-red-100 border border-red-200 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs font-bold text-red-500 uppercase tracking-widest mb-0.5">Before MATANA</div>
                  <div className="text-lg font-bold text-slate-900">Scattered &amp; manual</div>
                </div>
              </div>
              <ul className="space-y-4">
                {before.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-red-100 border border-red-200 flex items-center justify-center shrink-0 mt-0.5">
                      <svg className="w-3 h-3 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </div>
                    <span className="text-slate-600 text-sm leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* After column */}
          <Reveal delay={120}>
            <div className="rounded-3xl border border-emerald-200 bg-emerald-50/60 p-8 h-full">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-full bg-emerald-100 border border-emerald-200 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs font-bold text-emerald-600 uppercase tracking-widest mb-0.5">After MATANA</div>
                  <div className="text-lg font-bold text-slate-900">Connected &amp; effortless</div>
                </div>
              </div>
              <ul className="space-y-4">
                {after.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-emerald-100 border border-emerald-200 flex items-center justify-center shrink-0 mt-0.5">
                      <svg className="w-3 h-3 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-slate-700 text-sm leading-relaxed font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

        </div>

        {/* Mid-page CTA nudge */}
        <Reveal delay={200}>
          <div className="text-center mt-12">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-violet-600 to-blue-600 text-white font-semibold px-8 py-3.5 rounded-xl hover:brightness-110 transition-all shadow-lg shadow-violet-500/25 text-base"
            >
              Book a Demo
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </a>
          </div>
        </Reveal>

      </div>
    </section>
  );
}
