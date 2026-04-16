import Reveal from "@/components/Reveal";

const steps = [
  {
    number: "01",
    title: "Book a short intro call",
    desc: "Tell us about your team size and what you're managing today. We'll walk you through the platform in 20 minutes.",
  },
  {
    number: "02",
    title: "We set you up fast",
    desc: "Your company is configured and employees are onboarded in days — no IT project, no engineering required.",
  },
  {
    number: "03",
    title: "Run a real pilot",
    desc: "Use MATANA with your actual team and programs. You'll see the difference within the first few weeks.",
  },
  {
    number: "04",
    title: "Expand when ready",
    desc: "If the value is clear — and it usually is — you roll it out to the whole company on your timeline.",
  },
];

export default function Pilot() {
  return (
    <section className="py-24 bg-white" id="pilot">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left — copy */}
          <Reveal>
            <div>
              <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-full px-4 py-1.5 mb-7">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span className="text-emerald-700 text-sm font-medium">Low commitment. Real results.</span>
              </div>

              <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight mb-6 leading-[1.1]">
                Start with a pilot, not a contract
              </h2>

              <p className="text-lg text-slate-500 leading-relaxed mb-8">
                We know switching tools feels risky. That&apos;s why we start small —
                a real pilot with your team, fast to set up, easy to evaluate.
                No long implementation cycles. No pressure.
              </p>

              {/* Trust signals */}
              <ul className="space-y-3.5 mb-10">
                {[
                  "No long-term commitment required",
                  "Up and running in days, not weeks",
                  "No IT project or engineering setup",
                  "Dedicated onboarding support included",
                  "Cancel or expand on your own terms",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                      <svg className="w-3 h-3 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-slate-700 text-sm font-medium">{item}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-violet-600 to-blue-600 text-white font-semibold px-8 py-4 rounded-xl hover:brightness-110 transition-all shadow-lg shadow-violet-500/25 text-base"
              >
                Start a Pilot
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </a>
            </div>
          </Reveal>

          {/* Right — numbered steps */}
          <div className="space-y-5">
            {steps.map((step, index) => (
              <Reveal key={step.number} delay={index * 90}>
                <div className="flex gap-5 bg-slate-50 rounded-2xl p-6 border border-slate-200 hover:border-violet-200 hover:shadow-md transition-all duration-200">
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-violet-600 to-blue-600 flex items-center justify-center text-white text-sm font-bold shrink-0 shadow-sm shadow-violet-500/20">
                    {step.number}
                  </div>
                  <div>
                    <div className="font-bold text-slate-900 mb-1 leading-snug">{step.title}</div>
                    <p className="text-slate-500 text-sm leading-relaxed">{step.desc}</p>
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
