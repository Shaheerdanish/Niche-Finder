import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import PageContainer from "./PageContainer";
import Button from "../common/Button";


const NAV_ITEMS = [
  { label: "Discover", to: "/discover" },
  { label: "Reports", to: "/reports" },
  { label: "RPM Calculator", to: "/website-rpm-calculator" },
  { label: "Compare", to: "/compare" },
  { label: "Watchlist", to: "/watchlist" },
  { label: "Pricing", to: "/pricing" },
  { label: "Methodology", to: "/methodology" },
];


export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-slate-50">
      <PageContainer>
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex min-h-[44px] shrink-0 items-center gap-2 text-lg font-bold tracking-tight text-slate-900">
            <span aria-hidden="true" className="inline-block h-3 w-3 border border-slate-900 bg-[#facc15]" />
            <span>UntappedRPM</span>
          </Link>

          <nav className="hidden items-center gap-5 lg:flex" aria-label="Primary">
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

          <div className="hidden lg:block">
            <Link to="/discover">
              <Button size="sm">Start Research</Button>
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
            aria-label="Toggle navigation menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <div className="border-t border-slate-200 py-3 lg:hidden">
            <div className="flex flex-col gap-2">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm font-medium ${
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
