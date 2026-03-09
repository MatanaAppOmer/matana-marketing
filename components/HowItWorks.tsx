import Reveal from "@/components/Reveal";

const steps = [
  {
    number: "01",
    title: "Connect your organization",
    desc: "Onboard your company in minutes. Import employees, set budgets, and configure your experience program — all from the MATANA dashboard.",
    detail: "Fast setup · No engineering required",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z"
        />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Manage employee experience",
    desc: "Use the HR dashboard to send gifts, publish events, allocate budgets, manage perks, and track engagement — all from one place.",
    detail: "Dashboard · Budget tools · Analytics",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z"
        />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Employees engage through the app",
    desc: "Employees open the MATANA app to discover their gifts, explore perks, RSVP to events, join clubs, and manage their wallet — all beautifully designed.",
    detail: "Mobile app · iOS & Android",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 8.25h3m-3 3h3m-3 3h3"
        />
      </svg>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section
      className="py-24 bg-white border-y border-slate-200"
      id="how-it-works"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 rounded-full px-4 py-1.5 mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
              <span className="text-blue-700 text-sm font-medium">
                Simple by design
              </span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight mb-5">
              How MATANA works
            </h2>
            <p className="text-lg text-slate-500 leading-relaxed">
              Up and running in days, not months. No complex integrations. No
              dedicated IT project.
            </p>
          </div>
        </Reveal>

        {/* Steps */}
        <div className="relative">
          {/* Connector line — desktop only */}
          <div className="hidden lg:block absolute top-10 left-[calc(16.67%+2rem)] right-[calc(16.67%+2rem)] h-px bg-gradient-to-r from-violet-200 via-blue-200 to-violet-200" />

          <div className="grid lg:grid-cols-3 gap-8 lg:gap-6">
            {steps.map((step, index) => (
              <Reveal key={step.number} delay={index * 120}>
                <div className="relative flex flex-col">
                  {/* Step icon + number bubble */}
                  <div className="flex items-center gap-4 lg:flex-col lg:items-start mb-6">
                    <div className="relative shrink-0">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-600 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-violet-500/20">
                        {step.icon}
                      </div>
                      {/* Number badge */}
                      <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-white border-2 border-violet-200 flex items-center justify-center">
                        <span className="text-[10px] font-bold text-violet-600">
                          {index + 1}
                        </span>
                      </div>
                    </div>
                    {/* Mobile step label */}
                    <span className="lg:hidden text-xs font-bold text-violet-500 uppercase tracking-widest">
                      Step {step.number}
                    </span>
                  </div>

                  {/* Content card */}
                  <div className="flex-1 bg-slate-50 rounded-2xl p-6 border border-slate-200 hover:border-violet-200 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200">
                    {/* Desktop step label */}
                    <span className="hidden lg:block text-xs font-bold text-violet-500 uppercase tracking-widest mb-3">
                      Step {step.number}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 mb-3 leading-snug">
                      {step.title}
                    </h3>
                    <p className="text-slate-500 text-sm leading-relaxed mb-5">
                      {step.desc}
                    </p>
                    <div className="flex items-center gap-2 text-xs font-medium text-violet-600 bg-violet-50 rounded-lg px-3 py-2 w-fit">
                      <div className="w-1 h-1 rounded-full bg-violet-400" />
                      {step.detail}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
