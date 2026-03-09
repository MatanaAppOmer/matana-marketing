import Reveal from "@/components/Reveal";

const problems = [
  {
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
          d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75a2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25z"
        />
      </svg>
    ),
    title: "Fragmented Systems",
    desc: "Gifts on one platform, perks on another, events tracked in spreadsheets. Nothing talks to each other.",
    accent: "bg-red-50 text-red-500 border-red-100",
  },
  {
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
          d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
    title: "Manual Work",
    desc: "HR teams spend hours on admin, tracking budgets, chasing approvals, and sending reminders manually.",
    accent: "bg-orange-50 text-orange-500 border-orange-100",
  },
  {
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
          d="M15.182 16.318A4.486 4.486 0 0012.016 15a4.486 4.486 0 00-3.198 1.318M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75zm-.375 0h.008v.015h-.008V9.75zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75zm-.375 0h.008v.015h-.008V9.75z"
        />
      </svg>
    ),
    title: "Poor Employee Experience",
    desc: "For employees, the experience feels confusing, limited, and forgettable — so engagement stays low.",
    accent: "bg-slate-100 text-slate-500 border-slate-200",
  },
];

export default function Problem() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl mb-16">
            <div className="inline-flex items-center gap-2 bg-red-50 border border-red-200 rounded-full px-4 py-1.5 mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
              <span className="text-red-700 text-sm font-medium">
                The Problem
              </span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight mb-5">
              Employee value is scattered
            </h2>
            <p className="text-lg text-slate-500 leading-relaxed">
              Employee experience and HR teams manage perks, budgets, gifts, and
              benefits across disconnected tools. For employees, the experience
              feels confusing, limited, and forgettable.
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6">
          {problems.map((p, index) => (
            <Reveal key={p.title} delay={index * 110}>
              <div className="bg-white rounded-2xl border border-slate-200 p-7 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200">
                <div
                  className={`w-12 h-12 rounded-2xl border flex items-center justify-center mb-5 ${p.accent}`}
                >
                  {p.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3">
                  {p.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">{p.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
