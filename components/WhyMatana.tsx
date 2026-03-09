import Reveal from "@/components/Reveal";

const differentiators = [
  {
    label: "Purpose-built for EX",
    title: "Built for Employee Experience teams, not just HR",
    desc: "Most HR tools are built for compliance and administration. MATANA is built for the people who care about how employees feel at work — every perk, gift, and moment of recognition is first-class.",
    highlight: "EX-first, not HR-admin-first",
    iconBg: "bg-violet-100",
    iconColor: "text-violet-600",
    border: "border-violet-100 hover:border-violet-200",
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
          d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
        />
      </svg>
    ),
  },
  {
    label: "One system",
    title: "One platform instead of five disconnected tools",
    desc: "Gifts on one tool. Events in email. Perks in a spreadsheet. Budgets tracked manually. MATANA replaces all of that with a single, connected system that gives HR full visibility and employees one place to go.",
    highlight: "Replace the scattered stack",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    border: "border-blue-100 hover:border-blue-200",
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
          d="M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75a1.875 1.875 0 010 3.75H5.625a1.875 1.875 0 010-3.75z"
        />
      </svg>
    ),
  },
  {
    label: "Mobile-first",
    title: "Mobile-first engagement employees actually use",
    desc: "The MATANA employee app is designed for real adoption — not a portal employees forget exists. Gifts arrive with a notification. Perks are discoverable. Events are one tap away. Employees love it.",
    highlight: "Adoption from day one",
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-600",
    border: "border-emerald-100 hover:border-emerald-200",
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

export default function WhyMatana() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <Reveal>
          <div className="max-w-2xl mb-16">
            <div className="inline-flex items-center gap-2 bg-slate-100 border border-slate-200 rounded-full px-4 py-1.5 mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-slate-500" />
              <span className="text-slate-600 text-sm font-medium">
                Why teams choose MATANA
              </span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight mb-5">
              Different by design
            </h2>
            <p className="text-lg text-slate-500 leading-relaxed">
              MATANA isn&apos;t an add-on to your HR stack. It&apos;s the platform
              that finally puts employee experience at the center.
            </p>
          </div>
        </Reveal>

        {/* Cards */}
        <div className="grid lg:grid-cols-3 gap-6">
          {differentiators.map((d, index) => (
            <Reveal key={d.label} delay={index * 130}>
              <div
                className={`bg-white rounded-2xl p-8 border-2 transition-all hover:shadow-xl hover:-translate-y-1 duration-200 ${d.border}`}
              >
                {/* Icon */}
                <div
                  className={`w-12 h-12 rounded-2xl ${d.iconBg} ${d.iconColor} flex items-center justify-center mb-6`}
                >
                  {d.icon}
                </div>

                {/* Label */}
                <span className={`text-xs font-bold uppercase tracking-widest ${d.iconColor} mb-3 block`}>
                  {d.label}
                </span>

                {/* Title */}
                <h3 className="text-xl font-bold text-slate-900 mb-4 leading-snug">
                  {d.title}
                </h3>

                {/* Description */}
                <p className="text-slate-500 text-sm leading-relaxed mb-6">
                  {d.desc}
                </p>

                {/* Highlight pill */}
                <div
                  className={`inline-flex items-center gap-2 ${d.iconBg} rounded-xl px-4 py-2`}
                >
                  <svg
                    className={`w-3.5 h-3.5 ${d.iconColor}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={2.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span className={`text-xs font-semibold ${d.iconColor}`}>
                    {d.highlight}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
