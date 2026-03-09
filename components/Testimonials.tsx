import Reveal from "@/components/Reveal";

const testimonials = [
  {
    quote:
      "MATANA replaced scattered tools with one clear employee hub. Our team finally has a single place to manage everything — and employees actually notice the difference.",
    name: "Dana R.",
    role: "Head of Employee Experience",
    company: "Mid-size SaaS Company",
    initials: "DR",
    gradientFrom: "from-violet-500",
    gradientTo: "to-blue-500",
  },
  {
    quote:
      "Setup was simple, adoption was immediate. Our EX team finally has visibility and control in one place — and employees stopped asking us where to find things.",
    name: "Tal M.",
    role: "People Operations Lead",
    company: "Tech Company",
    initials: "TM",
    gradientFrom: "from-blue-500",
    gradientTo: "to-cyan-500",
  },
  {
    quote:
      "Within weeks, engagement noticeably improved. Employees actually use it — that's the biggest win. It made our culture more visible and our perks more meaningful.",
    name: "Yael S.",
    role: "HR Manager",
    company: "Growing Startup",
    initials: "YS",
    gradientFrom: "from-violet-600",
    gradientTo: "to-indigo-500",
  },
];

function StarRating() {
  return (
    <div className="flex gap-1 mb-5">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className="w-4 h-4 text-amber-400"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="py-24 bg-slate-50 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-xl mx-auto mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight mb-4">
              What early users are saying
            </h2>
            <p className="text-lg text-slate-500">
              HR and employee experience teams are already seeing the difference.
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, index) => (
            <Reveal key={t.name} delay={index * 120}>
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 flex flex-col overflow-hidden">
                {/* Subtle top accent line */}
                <div className="h-0.5 bg-gradient-to-r from-violet-300 via-blue-300 to-transparent" />

                <div className="p-8 flex flex-col flex-1">
                  <StarRating />

                  {/* Quote mark */}
                  <div className="text-slate-200 mb-3">
                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M11.192 15.757c0-.88-.23-1.618-.69-2.217-.326-.412-.768-.683-1.327-.812-.55-.128-1.07-.137-1.54-.028-.16-.95.1-1.626.41-2.025.315-.393.793-.707 1.433-.94.64-.232 1.37-.35 2.192-.35V8.25c-.87 0-1.73.12-2.58.36-.847.24-1.58.63-2.2 1.17-.61.54-1.06 1.2-1.35 1.97-.29.77-.4 1.67-.33 2.69.07.88.26 1.69.57 2.42.31.73.72 1.37 1.23 1.9.52.54 1.12.96 1.82 1.27.7.31 1.46.47 2.26.47.86 0 1.63-.17 2.31-.5.68-.33 1.24-.78 1.68-1.37.43-.58.65-1.24.65-1.97zm9.355 0c0-.88-.23-1.618-.69-2.217-.326-.42-.77-.692-1.327-.822-.56-.128-1.07-.136-1.54-.027-.16-.95.1-1.626.41-2.025.315-.393.793-.707 1.433-.94.64-.232 1.37-.35 2.192-.35V8.25c-.87 0-1.73.12-2.58.36-.847.24-1.58.63-2.2 1.17-.61.54-1.06 1.2-1.35 1.97-.29.77-.4 1.67-.33 2.69.07.88.26 1.69.57 2.42.31.73.72 1.37 1.23 1.9.52.54 1.12.96 1.82 1.27.7.31 1.46.47 2.26.47.86 0 1.63-.17 2.31-.5.68-.33 1.24-.78 1.68-1.37.43-.58.65-1.24.65-1.97z" />
                    </svg>
                  </div>

                  <p className="text-slate-700 text-sm leading-relaxed flex-1 mb-7">
                    &ldquo;{t.quote}&rdquo;
                  </p>

                  <div className="flex items-center gap-3 pt-5 border-t border-slate-100">
                    <div
                      className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.gradientFrom} ${t.gradientTo} flex items-center justify-center text-white text-xs font-bold shrink-0`}
                    >
                      {t.initials}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-900">
                        {t.name}
                      </div>
                      <div className="text-xs text-slate-500">
                        {t.role} &middot; {t.company}
                      </div>
                    </div>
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
