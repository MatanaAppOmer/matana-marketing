/**
 * ProductShot — reusable screenshot frame components.
 *
 * Both components show a polished CSS placeholder when no `src` is provided.
 * Swap in a real screenshot at any time by adding the `src` prop.
 *
 * Real screenshot files live in /public/screenshots/:
 *   /screenshots/dashboard-overview.png  — 1600×1000 (16:10)
 *   /screenshots/dashboard-budget.png    — 1600×1000 (16:10)
 *   /screenshots/app-home.png            — 1170×2200 (9:17)
 *   /screenshots/app-wallet.png          — 1170×2200 (9:17)
 *
 * Usage:
 *   <DashboardFrame src="/screenshots/dashboard-overview.png" alt="HR Dashboard" priority />
 *   <PhoneFrame     src="/screenshots/app-home.png"           alt="Employee App" />
 */

import Image from "next/image";

// ─── Dashboard Frame ──────────────────────────────────────────────────────────

export interface DashboardFrameProps {
  /** Path to a real screenshot, e.g. "/screenshots/dashboard-overview.png" */
  src?: string;
  alt?: string;
  /** Pass true for above-the-fold images to prioritise LCP */
  priority?: boolean;
  /** Next.js sizes hint — defaults suit a ~50vw usage */
  sizes?: string;
  className?: string;
}

export function DashboardFrame({
  src,
  alt = "MATANA — HR Dashboard",
  priority = false,
  sizes = "(max-width: 1024px) 95vw, 50vw",
  className = "",
}: DashboardFrameProps) {
  return (
    <div
      className={`bg-white rounded-2xl shadow-2xl border border-slate-200/80 overflow-hidden ${className}`}
    >
      {/* Browser-style window chrome */}
      <div className="flex items-center gap-1.5 px-4 py-2 bg-slate-50 border-b border-slate-200 shrink-0">
        <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
        <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
        <div className="ml-3 flex-1 bg-slate-200 rounded h-3 max-w-[140px]" />
        <span className="text-[10px] text-slate-400 font-medium ml-2 shrink-0 hidden sm:inline">
          {alt}
        </span>
      </div>

      {/* Real screenshot */}
      {src ? (
        <div className="relative w-full" style={{ aspectRatio: "1600 / 1000" }}>
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes={sizes}
            className="object-cover object-top"
          />
        </div>
      ) : (
        <DashboardPlaceholder />
      )}
    </div>
  );
}

function DashboardPlaceholder() {
  const rows = [
    { init: "S", name: "Sarah K.", action: "Gift sent", done: true },
    { init: "T", name: "Q3 Event", action: "Event created", done: false },
    { init: "A", name: "Alex M.", action: "Birthday gift", done: true },
    { init: "D", name: "Design Team", action: "Perk redeemed", done: true },
  ];

  return (
    <div className="bg-slate-50 p-4">
      {/* Stats */}
      <div className="grid grid-cols-3 gap-2.5 mb-4">
        <div className="bg-violet-50 rounded-xl p-3">
          <div className="text-xl font-bold text-violet-700">248</div>
          <div className="text-xs text-slate-500 mt-0.5">Employees</div>
        </div>
        <div className="bg-blue-50 rounded-xl p-3">
          <div className="text-xl font-bold text-blue-700">$12.4k</div>
          <div className="text-xs text-slate-500 mt-0.5">Budget Used</div>
        </div>
        <div className="bg-emerald-50 rounded-xl p-3">
          <div className="text-xl font-bold text-emerald-700">92%</div>
          <div className="text-xs text-slate-500 mt-0.5">Engagement</div>
        </div>
      </div>
      {/* Tab bar */}
      <div className="flex border-b border-slate-200 mb-3 gap-1">
        {["Employees", "Gifts", "Events", "Budget"].map((tab, i) => (
          <span
            key={tab}
            className={`pb-2 text-xs font-semibold px-2 ${
              i === 0
                ? "text-violet-600 border-b-2 border-violet-600"
                : "text-slate-400"
            }`}
          >
            {tab}
          </span>
        ))}
      </div>
      {/* Activity rows */}
      <div className="space-y-2">
        {rows.map((item) => (
          <div
            key={item.name}
            className="flex items-center gap-3 bg-white rounded-xl px-3 py-2 border border-slate-100"
          >
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
              {item.init}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-semibold text-slate-700 truncate">
                {item.name}
              </div>
              <div className="text-xs text-slate-400">{item.action}</div>
            </div>
            <span
              className={`text-xs px-2 py-0.5 rounded-full font-medium shrink-0 ${
                item.done
                  ? "bg-emerald-50 text-emerald-600"
                  : "bg-blue-50 text-blue-600"
              }`}
            >
              {item.done ? "Done" : "Active"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Phone Frame ──────────────────────────────────────────────────────────────

export interface PhoneFrameProps {
  /** Path to a real screenshot, e.g. "/screenshots/app-home.png" */
  src?: string;
  alt?: string;
  /** Next.js sizes hint — defaults suit a small fixed-width usage */
  sizes?: string;
  className?: string;
}

export function PhoneFrame({
  src,
  alt = "Employee App",
  sizes = "200px",
  className = "",
}: PhoneFrameProps) {
  return (
    <div
      className={`bg-slate-900 rounded-[28px] border-[3px] border-slate-700 shadow-2xl overflow-hidden ${className}`}
    >
      {/* Pill notch */}
      <div className="mx-auto mt-2.5 w-12 h-1.5 bg-slate-700 rounded-full" />

      {/* Real screenshot — ratio matches actual files: 1170 × 2200 */}
      {src ? (
        <div
          className="relative w-full"
          style={{ aspectRatio: "1170 / 2200" }}
        >
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            className="object-cover object-top"
          />
        </div>
      ) : (
        <PhonePlaceholder />
      )}
    </div>
  );
}

function PhonePlaceholder() {
  return (
    <div className="px-2.5 pt-1.5 pb-4">
      {/* Status bar */}
      <div className="flex justify-between items-center mb-1.5 px-1">
        <span className="text-slate-500 text-[9px] font-medium">9:41</span>
        <div className="flex gap-0.5">
          <div className="w-1 h-1 rounded-full bg-slate-600" />
          <div className="w-1 h-1 rounded-full bg-slate-500" />
          <div className="w-1 h-1 rounded-full bg-slate-400" />
        </div>
      </div>
      {/* Gradient header */}
      <div className="bg-gradient-to-br from-violet-600 to-blue-600 rounded-xl p-2.5 text-white mb-2">
        <div className="text-[8px] text-white/70">Good morning,</div>
        <div className="font-bold text-sm leading-tight">Sarah</div>
        <div className="mt-1.5 bg-white/20 rounded-lg p-2">
          <div className="text-[8px] text-white/70">Wallet</div>
          <div className="font-bold text-base">$240</div>
        </div>
      </div>
      {/* Benefit cards */}
      <div className="space-y-1.5">
        <div className="bg-violet-50 rounded-lg px-2.5 py-2">
          <div className="text-[10px] font-semibold text-violet-700">
            Birthday Gift
          </div>
          <div className="text-[9px] text-slate-400">New for you</div>
        </div>
        <div className="bg-blue-50 rounded-lg px-2.5 py-2">
          <div className="text-[10px] font-semibold text-blue-700">
            Perks Store
          </div>
          <div className="text-[9px] text-slate-400">12 available</div>
        </div>
        <div className="bg-emerald-50 rounded-lg px-2.5 py-2">
          <div className="text-[10px] font-semibold text-emerald-700">
            Team Event
          </div>
          <div className="text-[9px] text-slate-400">RSVP open</div>
        </div>
        <div className="bg-orange-50 rounded-lg px-2.5 py-2">
          <div className="text-[10px] font-semibold text-orange-700">
            My Clubs
          </div>
          <div className="text-[9px] text-slate-400">3 joined</div>
        </div>
      </div>
    </div>
  );
}
