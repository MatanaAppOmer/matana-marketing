function CheckIcon() {
  return (
    <svg
      className="w-5 h-5"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5 13l4 4L19 7"
      />
    </svg>
  );
}

const bullets = [
  {
    title: "HR dashboard + employee mobile app",
    sub: "Two experiences, one connected platform.",
  },
  {
    title: "Simple onboarding for employees",
    sub: "Employees are up and running in minutes.",
  },
  {
    title: "One place for employee value",
    sub: "No more juggling disconnected tools.",
  },
];

export default function Trust() {
  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4 tracking-tight">
            Built for modern HR and Employee Experience teams
          </h2>
          <p className="text-lg text-slate-500 leading-relaxed">
            MATANA helps organizations manage employee perks, gifts, budgets,
            events, and engagement from one simple platform.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5 max-w-4xl mx-auto">
          {bullets.map((item) => (
            <div
              key={item.title}
              className="flex gap-4 bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-md transition-shadow"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-blue-600 flex items-center justify-center text-white shrink-0 mt-0.5">
                <CheckIcon />
              </div>
              <div>
                <div className="font-semibold text-slate-800 text-sm leading-snug mb-1">
                  {item.title}
                </div>
                <div className="text-slate-500 text-sm">{item.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
