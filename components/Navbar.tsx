import Image from "next/image";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2.5">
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
              href="https://dashboard.matana-il.com/dashboard"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:block text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors"
            >
              Sign in
            </a>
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
