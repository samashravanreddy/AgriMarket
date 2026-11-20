import {
  Sprout,
  LayoutDashboard,
  TrendingUp,
  CalendarDays,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

const navigation = [
  { id: "dashboard", label: "Market Dashboard", short: "Markets", icon: LayoutDashboard },
  { id: "crops", label: "Crop Recommendation", short: "Crop Advice", icon: Sprout },
  { id: "calendar", label: "Crop Calendar", short: "Calendar", icon: CalendarDays },
];

export default function Navbar({ activePage, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = (page) => {
    onNavigate(page);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-emerald-100 bg-white/95 shadow-sm backdrop-blur">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => navigate("dashboard")}
            className="flex items-center gap-3 text-left"
            aria-label="AgriMarket home"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-700 text-white shadow-sm">
              <Sprout size={25} />
            </span>
            <span>
              <span className="block text-xl font-extrabold tracking-tight text-emerald-950">
                AgriMarket
              </span>
              <span className="hidden text-xs text-slate-500 sm:block">
                Telangana farmer services
              </span>
            </span>
          </button>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
            {navigation.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => navigate(id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                  activePage === id
                    ? "bg-emerald-700 text-white shadow-sm"
                    : "text-slate-600 hover:bg-emerald-50 hover:text-emerald-800"
                }`}
              >
                <Icon size={17} />
                {label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            className="rounded-xl p-2 text-slate-600 hover:bg-emerald-50 md:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>

        {menuOpen && (
          <nav className="border-t border-emerald-100 bg-white p-3 md:hidden" aria-label="Mobile navigation">
            {navigation.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => navigate(id)}
                className={`mb-1 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold ${
                  activePage === id
                    ? "bg-emerald-50 text-emerald-800"
                    : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                <Icon size={19} />
                {label}
              </button>
            ))}
          </nav>
        )}
      </header>

      <nav className="mobile-bottom-nav fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-emerald-100 bg-white/95 px-2 pb-[env(safe-area-inset-bottom)] pt-2 shadow-[0_-8px_24px_rgba(15,60,35,0.08)] backdrop-blur md:hidden" aria-label="Bottom navigation">
        {navigation.map(({ id, short, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => navigate(id)}
            className={`flex flex-col items-center gap-1 rounded-xl px-1 py-2 text-[11px] font-semibold ${
              activePage === id ? "text-emerald-800" : "text-slate-500"
            }`}
          >
            <Icon size={20} strokeWidth={activePage === id ? 2.5 : 1.8} />
            {short}
          </button>
        ))}
      </nav>
    </>
  );
}
