import { DashboardFrame, PhoneFrame } from "@/components/ProductShot";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white pt-24 pb-20 lg:pt-32 lg:pb-32">

      {/* ── Premium background glow system ───────────────────────────────── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
        {/* Ambient left accent */}
        <div className="absolute -top-48 -left-48 w-[680px] h-[680px] rounded-full bg-violet-200/25 blur-[110px]" />
        {/* Main halo — centred behind the product visual (right half) */}
        <div className="absolute -top-32 right-0 w-[900px] h-[900px] translate-x-1/4 rounded-full bg-violet-300/18 blur-[130px]" />
        {/* Secondary blue accent within product zone */}
        <div className="absolute top-1/3 right-[8%] w-[520px] h-[520px] rounded-full bg-blue-300/16 blur-[100px]" />
        {/* Floor separator */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* ── Left: Copy ───────────────────────────────────────────────── */}
          <div className="max-w-xl">

            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 bg-violet-50 border border-violet-200 rounded-full px-4 py-1.5 mb-8 anim-fade-in"
              style={{ animationDelay: '0ms' }}
            >
              <div className="w-1.5 h-1.5 rounded-full bg-violet-500" />
              <span className="text-violet-700 text-sm font-medium">
                Employee Experience Platform
              </span>
            </div>

            {/* Headline */}
            <h1
              className="text-5xl lg:text-[3.75rem] font-bold text-slate-900 tracking-tight leading-[1.07] mb-6 anim-fade-in-up"
              style={{ animationDelay: '80ms' }}
            >
              The Employee{" "}
              <span className="bg-gradient-to-r from-violet-600 to-blue-600 bg-clip-text text-transparent">
                Experience
              </span>{" "}
              Platform
            </h1>

            {/* Lead */}
            <p
              className="text-lg lg:text-xl text-slate-600 font-medium mb-4 leading-relaxed anim-fade-in-up"
              style={{ animationDelay: '180ms' }}
            >
              Managed by HR and EX teams.
              <br className="hidden sm:block" />
              Loved by every employee.
            </p>

            {/* Body */}
            <p
              className="text-base text-slate-500 mb-10 leading-relaxed anim-fade-in-up"
              style={{ animationDelay: '260ms' }}
            >
              One platform that brings together gifts, perks, events, clubs, and
              budget management — with a powerful dashboard for HR teams and a
              beautiful mobile app for every employee.
            </p>

            {/* CTAs */}
            <div
              className="flex flex-col sm:flex-row gap-3.5 anim-fade-in-up"
              style={{ animationDelay: '340ms' }}
            >
              {/* Primary */}
              <a
                href="#contact"
                className="inline-flex items-center justify-center bg-gradient-to-r from-violet-600 to-blue-600 text-white font-semibold px-7 py-3.5 rounded-xl hover:brightness-110 transition-all shadow-lg shadow-violet-500/25 text-base"
              >
                Book a Demo
              </a>
              {/* Secondary */}
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 bg-white text-slate-700 font-semibold px-7 py-3.5 rounded-xl border border-slate-200 hover:border-violet-300 hover:bg-violet-50/50 hover:text-violet-700 transition-all text-base"
              >
                See How It Works
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </a>
            </div>

            {/* Social proof */}
            <div
              className="mt-9 pt-8 border-t border-slate-100 flex items-center gap-3 anim-fade-in-up"
              style={{ animationDelay: '440ms' }}
            >
              <div className="flex -space-x-2 shrink-0">
                <div className="w-8 h-8 rounded-full border-2 border-white bg-gradient-to-br from-violet-500 to-violet-700" />
                <div className="w-8 h-8 rounded-full border-2 border-white bg-gradient-to-br from-blue-500 to-blue-700" />
                <div className="w-8 h-8 rounded-full border-2 border-white bg-gradient-to-br from-emerald-500 to-emerald-700" />
                <div className="w-8 h-8 rounded-full border-2 border-white bg-gradient-to-br from-orange-400 to-orange-600" />
              </div>
              <p className="text-sm text-slate-500">
                Trusted by{" "}
                <span className="font-semibold text-slate-700">
                  HR &amp; EX teams
                </span>{" "}
                at growing companies
              </p>
            </div>
          </div>

          {/* ── Right: Product screenshots ───────────────────────────────── */}
          <div
            className="relative anim-fade-in-up"
            id="platform"
            style={{ animationDelay: '120ms' }}
          >
            {/* Gradient backdrop */}
            <div className="absolute inset-0 bg-gradient-to-br from-violet-50 via-blue-50/60 to-slate-50 rounded-3xl border border-slate-200/80 pointer-events-none" />
            {/* Inner highlight rim — premium gloss feel */}
            <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/80 pointer-events-none" />

            <div className="relative p-4 sm:p-5 pb-14">
              <div className="flex items-end gap-3">

                {/* HR Dashboard — 1600×1000 */}
                <div className="flex-1 min-w-0">
                  <DashboardFrame
                    src="/screenshots/dashboard-overview.png"
                    alt="MATANA — HR Dashboard"
                    priority
                    sizes="(max-width: 640px) 95vw, (max-width: 1024px) 90vw, 44vw"
                  />
                </div>

                {/* Employee App — hidden on mobile */}
                <div className="hidden sm:block w-[112px] shrink-0">
                  <PhoneFrame
                    src="/screenshots/app-home.png"
                    alt="Employee App"
                    sizes="120px"
                  />
                </div>

              </div>
            </div>

            {/* Floating engagement pill */}
            <div className="absolute bottom-5 left-5 flex items-center gap-2.5 bg-white/95 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg border border-slate-200/80">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-xs font-semibold text-slate-700">
                92% average engagement rate
              </span>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
