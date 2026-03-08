export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-blue-600 flex items-center justify-center shrink-0">
              <svg
                className="w-4 h-4 text-white"
                fill="currentColor"
                viewBox="0 0 16 16"
              >
                <path d="M8 1.5a6.5 6.5 0 100 13 6.5 6.5 0 000-13zM0 8a8 8 0 1116 0A8 8 0 010 8z" />
                <path d="M5 6.5A1.5 1.5 0 016.5 5h3A1.5 1.5 0 0111 6.5v3A1.5 1.5 0 019.5 11h-3A1.5 1.5 0 015 9.5v-3z" />
              </svg>
            </div>
            <span className="font-bold text-slate-900 text-lg tracking-tight">
              MATANA
            </span>
          </div>

          {/* Nav links — desktop only */}
          <nav className="hidden md:flex items-center gap-8">
            <a
              href="#platform"
              className="text-sm text-slate-600 hover:text-slate-900 font-medium transition-colors"
            >
              Platform
            </a>
            <a
              href="#features"
              className="text-sm text-slate-600 hover:text-slate-900 font-medium transition-colors"
            >
              Features
            </a>
            <a
              href="#pricing"
              className="text-sm text-slate-600 hover:text-slate-900 font-medium transition-colors"
            >
              Pricing
            </a>
          </nav>

          {/* CTA */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden sm:block text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              Sign in
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center bg-gradient-to-r from-violet-600 to-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:opacity-90 transition-opacity"
            >
              Book a Demo
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
