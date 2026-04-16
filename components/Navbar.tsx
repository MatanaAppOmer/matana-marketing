import Image from "next/image";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* ── Logo ── */}
          <a href="/" className="flex items-center gap-2.5 shrink-0">
            <Image
              src="/_MATANA%20Employee%20App%20Icon.png"
              alt="MATANA"
              width={32}
              height={32}
              className="rounded-lg shrink-0"
              priority
            />
            <span className="font-bold text-slate-900 text-lg tracking-tight">
              MATANA
            </span>
          </a>

          {/* ── Nav links — desktop only ── */}
          <nav className="hidden md:flex items-center gap-7">
            <a
              href="#platform"
              className="text-sm text-slate-500 hover:text-slate-900 font-medium transition-colors"
            >
              Platform
            </a>
            <a
              href="#use-cases"
              className="text-sm text-slate-500 hover:text-slate-900 font-medium transition-colors"
            >
              Use Cases
            </a>
            <a
              href="#pricing"
              className="text-sm text-slate-500 hover:text-slate-900 font-medium transition-colors"
            >
              Pricing
            </a>
          </nav>

          {/* ── Right actions ── */}
          <div className="flex items-center gap-3">

            {/* Dashboard Login — clearly secondary, desktop only */}
            <div className="relative hidden sm:block group">
              <a
                href="https://dashboard.matana-il.com/dashboard"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-800 transition-colors px-3 py-2 rounded-lg hover:bg-slate-100"
              >
                <svg
                  className="w-4 h-4 text-slate-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth={1.75}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
                </svg>
                Dashboard Login
              </a>
              {/* CSS-only tooltip — desktop only */}
              <div className="pointer-events-none absolute top-full left-1/2 -translate-x-1/2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-150 z-10">
                <div className="bg-slate-800 text-white text-xs font-medium px-2.5 py-1.5 rounded-lg whitespace-nowrap shadow-lg">
                  For HR &amp; managers
                  <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-800 rotate-45" />
                </div>
              </div>
            </div>

            {/* Primary CTA — highest visual weight */}
            <a
              href="#contact"
              className="inline-flex items-center justify-center bg-gradient-to-r from-violet-600 to-blue-600 text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:brightness-110 transition-all shadow-sm shadow-violet-500/20"
            >
              Book a Demo
            </a>
          </div>

        </div>
      </div>
    </header>
  );
}
