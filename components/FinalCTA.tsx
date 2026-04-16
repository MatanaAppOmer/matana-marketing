import Reveal from "@/components/Reveal";

export default function FinalCTA() {
  return (
    <section
      className="relative overflow-hidden bg-gradient-to-br from-violet-700 via-violet-600 to-blue-600 py-24 lg:py-32"
      id="contact"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-white/5 rounded-full" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-white/5 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/3 rounded-full" />
      </div>

      <Reveal>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 border border-white/30 rounded-full px-4 py-1.5 mb-8">
            <div className="w-1.5 h-1.5 rounded-full bg-white" />
            <span className="text-white text-sm font-medium">
              Ready to see the difference?
            </span>
          </div>

          <h2 className="text-4xl lg:text-6xl font-bold text-white tracking-tight mb-6 leading-[1.1]">
            Your employees deserve better than a spreadsheet
          </h2>

          <p className="text-lg lg:text-xl text-white/80 mb-5 leading-relaxed max-w-2xl mx-auto">
            In a short demo, we&apos;ll show you exactly how MATANA works for a company
            like yours — gifts, perks, events, budgets, and the employee app.
          </p>

          <p className="text-base text-white/55 mb-12">
            No commitment. No long sales process. Just a real look at the platform.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {/* Primary */}
            <a
              href="mailto:support@matana-il.com"
              className="inline-flex items-center justify-center bg-white text-violet-700 font-bold px-9 py-4 rounded-xl hover:brightness-105 hover:shadow-2xl transition-all text-base shadow-xl shadow-black/20"
            >
              Book a Demo
            </a>
            {/* Secondary */}
            <a
              href="#pilot"
              className="inline-flex items-center justify-center gap-2 bg-transparent text-white font-semibold px-9 py-4 rounded-xl border-2 border-white/50 hover:border-white hover:bg-white/10 transition-all text-base"
            >
              Start a Pilot
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>

          {/* Trust signals */}
          <div className="mt-14 flex flex-wrap justify-center gap-x-8 gap-y-3 text-white/60 text-sm">
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
              </svg>
              No long-term contracts
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
              </svg>
              Up and running in days
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 15.182a4.5 4.5 0 01-6.364 0M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Dedicated onboarding support
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3" />
              </svg>
              iOS &amp; Android included
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
