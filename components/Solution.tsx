import { DashboardFrame, PhoneFrame } from "@/components/ProductShot";

const hrFeatures = [
  "Manage employees and teams",
  "Send gifts and personalized perks",
  "Control and track budgets",
  "Organize and publish events",
  "Monitor engagement and participation",
];

const empFeatures = [
  "Receive gifts and surprises",
  "Discover and redeem perks",
  "RSVP and attend events",
  "Join clubs and communities",
  "Use their personal wallet balance",
];

function CheckItem({ label }: { label: string }) {
  return (
    <li className="flex items-start gap-3">
      <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center shrink-0 mt-0.5">
        <svg
          className="w-3 h-3 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          strokeWidth={3}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <span className="text-white/90 text-sm leading-relaxed">{label}</span>
    </li>
  );
}

function OutlineCheckItem({ label }: { label: string }) {
  return (
    <li className="flex items-start gap-3">
      <div className="w-5 h-5 rounded-full bg-violet-100 flex items-center justify-center shrink-0 mt-0.5">
        <svg
          className="w-3 h-3 text-violet-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          strokeWidth={3}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <span className="text-slate-700 text-sm leading-relaxed">{label}</span>
    </li>
  );
}

export default function Solution() {
  return (
    <section className="py-24 bg-slate-50 border-y border-slate-200" id="platform">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-violet-50 border border-violet-200 rounded-full px-4 py-1.5 mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-violet-500" />
            <span className="text-violet-700 text-sm font-medium">
              The Solution
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight mb-5">
            One platform.{" "}
            <span className="bg-gradient-to-r from-violet-600 to-blue-600 bg-clip-text text-transparent">
              Two experiences.
            </span>
          </h2>
          <p className="text-lg text-slate-500 leading-relaxed">
            MATANA is built for both sides of the relationship — giving HR teams
            control and giving employees a beautiful, engaging experience.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">

          {/* ── HR Side ── */}
          <div className="relative bg-gradient-to-br from-violet-600 to-blue-700 rounded-3xl p-8 lg:p-10 overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2 pointer-events-none" />

            <div className="relative">
              <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-3 py-1.5 mb-6">
                <svg
                  className="w-4 h-4 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                >
                  <rect x="3" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="14" width="7" height="7" rx="1" />
                  <rect x="3" y="14" width="7" height="7" rx="1" />
                </svg>
                <span className="text-white text-xs font-semibold uppercase tracking-wide">
                  For HR &amp; EX Teams
                </span>
              </div>

              <h3 className="text-2xl lg:text-3xl font-bold text-white mb-3">
                Full control from one dashboard
              </h3>
              <p className="text-white/70 text-sm mb-8 leading-relaxed">
                HR and Employee Experience teams get a powerful, intuitive
                dashboard to manage everything from one place.
              </p>

              <ul className="space-y-3.5 mb-8">
                {hrFeatures.map((f) => (
                  <CheckItem key={f} label={f} />
                ))}
              </ul>

              {/*
               * Dashboard screenshot — dashboard-budget.png (1600×1000)
               * Clipped to max-h-[200px] so it reads as a "peek" without
               * overwhelming the card. Shows the chrome bar + top of screen.
               */}
              <div className="max-h-[200px] overflow-hidden rounded-xl shadow-xl">
                <DashboardFrame
                  src="/screenshots/dashboard-budget.png"
                  alt="Budget & gifts dashboard"
                  sizes="(max-width: 1024px) 85vw, 40vw"
                />
              </div>
            </div>
          </div>

          {/* ── Employee Side ── */}
          <div className="relative bg-white rounded-3xl p-8 lg:p-10 border border-slate-200 shadow-sm overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-violet-50 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-50 rounded-full translate-y-1/2 -translate-x-1/2 pointer-events-none" />

            <div className="relative">
              <div className="inline-flex items-center gap-2 bg-violet-50 border border-violet-200 rounded-full px-3 py-1.5 mb-6">
                <svg
                  className="w-4 h-4 text-violet-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z"
                  />
                </svg>
                <span className="text-violet-700 text-xs font-semibold uppercase tracking-wide">
                  For Employees
                </span>
              </div>

              <h3 className="text-2xl lg:text-3xl font-bold text-slate-900 mb-3">
                A beautiful experience in their pocket
              </h3>
              <p className="text-slate-500 text-sm mb-8 leading-relaxed">
                Employees get a mobile app that makes them feel valued — with
                gifts, perks, events, and their company wallet all in one place.
              </p>

              <ul className="space-y-3.5 mb-8">
                {empFeatures.map((f) => (
                  <OutlineCheckItem key={f} label={f} />
                ))}
              </ul>

              {/*
               * Phone screenshot — app-wallet.png (1170×2200)
               * Shown centred at a contained width to keep the card balanced.
               */}
              <div className="flex justify-center">
                <PhoneFrame
                  src="/screenshots/app-wallet.png"
                  alt="Employee wallet screen"
                  className="w-[130px]"
                  sizes="140px"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
