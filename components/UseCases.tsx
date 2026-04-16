import Reveal from "@/components/Reveal";

const cases = [
  {
    emoji: "🎁",
    title: "Gifts & Special Moments",
    tagline: "Never miss a birthday, milestone, or win again.",
    hrAngle: "Set rules once — MATANA automates birthday gifts, work anniversaries, and custom milestones. No more manual reminders or last-minute scrambles.",
    empAngle: "Employees receive a personal notification with their gift. It feels thoughtful, not like a form letter.",
    hrLabel: "For HR teams",
    empLabel: "For employees",
    iconBg: "bg-violet-100",
    iconColor: "text-violet-600",
    border: "border-violet-100",
    accent: "from-violet-50 to-violet-100/50",
  },
  {
    emoji: "⭐",
    title: "Perks & Benefits",
    tagline: "A perks catalog your team will actually use.",
    hrAngle: "Manage your entire perks program centrally. Set budgets per employee, track redemptions, and see which perks are actually valued.",
    empAngle: "Employees browse and redeem perks right from the app — subscriptions, wellness, food, and more. No HR ticket needed.",
    hrLabel: "For HR teams",
    empLabel: "For employees",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    border: "border-blue-100",
    accent: "from-blue-50 to-blue-100/50",
  },
  {
    emoji: "📅",
    title: "Events & RSVPs",
    tagline: "Plan and manage company events without the chaos.",
    hrAngle: "Create and publish events in minutes. Track RSVPs in real time, send reminders, and see attendance without chasing anyone over WhatsApp.",
    empAngle: "Employees see upcoming events in the app and RSVP with a single tap. They get automatic reminders so nothing slips through.",
    hrLabel: "For HR teams",
    empLabel: "For employees",
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-600",
    border: "border-emerald-100",
    accent: "from-emerald-50 to-emerald-100/50",
  },
  {
    emoji: "💰",
    title: "Budget Visibility & Control",
    tagline: "Know exactly where every shekel goes.",
    hrAngle: "Set budgets per employee, per team, or per program. See real-time spend across all activities. No more end-of-month surprises.",
    empAngle: "Every employee has a transparent wallet that shows their balance and how they can use it. Flexible and fair.",
    hrLabel: "For HR teams",
    empLabel: "For employees",
    iconBg: "bg-orange-100",
    iconColor: "text-orange-600",
    border: "border-orange-100",
    accent: "from-orange-50 to-orange-100/50",
  },
];

export default function UseCases() {
  return (
    <section className="py-24 bg-white" id="use-cases">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 bg-violet-50 border border-violet-200 rounded-full px-4 py-1.5 mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-violet-500" />
              <span className="text-violet-700 text-sm font-medium">Use cases</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight mb-5">
              Everything your team manages,{" "}
              <span className="bg-gradient-to-r from-violet-600 to-blue-600 bg-clip-text text-transparent">
                finally in one place
              </span>
            </h2>
            <p className="text-lg text-slate-500 leading-relaxed">
              MATANA covers every touchpoint of the employee experience — with value
              for both the HR team managing it and the employees living it.
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-6">
          {cases.map((c, index) => (
            <Reveal key={c.title} delay={index * 90}>
              <div className={`rounded-3xl border ${c.border} bg-white overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-200 h-full`}>
                {/* Card header */}
                <div className={`bg-gradient-to-br ${c.accent} p-7 pb-5 border-b ${c.border}`}>
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-2xl ${c.iconBg} flex items-center justify-center text-2xl shrink-0`}>
                      {c.emoji}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 leading-snug mb-1">
                        {c.title}
                      </h3>
                      <p className={`text-sm font-medium ${c.iconColor}`}>{c.tagline}</p>
                    </div>
                  </div>
                </div>

                {/* Two-panel body */}
                <div className="p-7 grid sm:grid-cols-2 gap-5">
                  {/* HR angle */}
                  <div>
                    <div className={`inline-flex items-center gap-1.5 ${c.iconBg} rounded-full px-3 py-1 mb-3`}>
                      <svg className={`w-3.5 h-3.5 ${c.iconColor}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
                      </svg>
                      <span className={`text-xs font-bold ${c.iconColor}`}>{c.hrLabel}</span>
                    </div>
                    <p className="text-slate-600 text-sm leading-relaxed">{c.hrAngle}</p>
                  </div>

                  {/* Employee angle */}
                  <div>
                    <div className="inline-flex items-center gap-1.5 bg-slate-100 rounded-full px-3 py-1 mb-3">
                      <svg className="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3" />
                      </svg>
                      <span className="text-xs font-bold text-slate-500">{c.empLabel}</span>
                    </div>
                    <p className="text-slate-500 text-sm leading-relaxed">{c.empAngle}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}
