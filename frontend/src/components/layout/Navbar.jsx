import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Compass } from "lucide-react";
import PageContainer from "./PageContainer";
import Button from "../common/Button";
const WatchlistPage = lazy(() => import("./pages/WatchlistPage"));


const NAV_ITEMS = [
  { label: "Discover", to: "/discover" },
  { label: "Reports", to: "/reports" },
  { label: "RPM Calculator", to: "/website-rpm-calculator" },
  { label: "Compare", to: "/compare" },
  { label: "Watchlist", to: "/watchlist" },
  { label: "Methodology", to: "/methodology" },
];


export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <PageContainer>
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <Compass className="h-6 w-6 text-blue-600" />
            <span>NichePulse</span>
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors ${
                    isActive ? "text-blue-600" : "text-slate-600 hover:text-slate-900"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:block">
            <Link to="/discover">
              <Button size="sm">Start Research</Button>
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
            aria-label="Toggle navigation menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <div className="border-t border-slate-200 py-3 md:hidden">
            <div className="flex flex-col gap-2">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2 text-sm font-medium ${
                      isActive ? "bg-blue-50 text-blue-600" : "text-slate-700 hover:bg-slate-50"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <Link to="/discover" onClick={() => setOpen(false)} className="pt-1">
                <Button size="sm" className="w-full">
                  Start Research
                </Button>
              </Link>
            </div>
          </div>
        )}
      </PageContainer>
    </header>
  );
}
