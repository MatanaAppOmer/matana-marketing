import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <Image
                src="/_MATANA%20Employee%20App%20Icon.png"
                alt="MATANA"
                width={32}
                height={32}
                className="rounded-lg shrink-0"
              />
              <span className="font-bold text-white text-lg tracking-tight">
                MATANA
              </span>
            </div>
            <p className="text-sm leading-relaxed max-w-xs">
              The employee experience platform. Managed by HR teams. Loved by
              every employee.
            </p>
          </div>

          {/* Product links */}
          <div>
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">
              Product
            </div>
            <ul className="space-y-3">
              <li>
                <a
                  href="#platform"
                  className="text-sm hover:text-white transition-colors"
                >
                  Platform Overview
                </a>
              </li>
              <li>
                <a
                  href="#features"
                  className="text-sm hover:text-white transition-colors"
                >
                  Features
                </a>
              </li>
              <li>
                <a
                  href="#pricing"
                  className="text-sm hover:text-white transition-colors"
                >
                  Pricing
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-sm hover:text-white transition-colors"
                >
                  Book a Demo
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">
              Contact
            </div>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:support@matana-il.com"
                  className="text-sm hover:text-white transition-colors flex items-center gap-2"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                    />
                  </svg>
                  support@matana-il.com
                </a>
              </li>
              <li>
                <a
                  href="/privacy-policy"
                  className="text-sm hover:text-white transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-sm hover:text-white transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-600">
            &copy; {new Date().getFullYear()} MATANA. All rights reserved.
          </p>
          <p className="text-xs text-slate-600">
            The employee experience platform for modern companies.
          </p>
        </div>
      </div>
    </footer>
  );
}
