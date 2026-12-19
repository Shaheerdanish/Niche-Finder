import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Compass } from "lucide-react";
import PageContainer from "../components/layout/PageContainer";
import Card from "../components/common/Card";

const LINKS = [
  { to: "/", label: "Home", desc: "Start from the UntappedRPM homepage." },
  { to: "/discover", label: "Discover Niches", desc: "Search country-isolated website niches." },
  { to: "/website-rpm-calculator", label: "RPM Calculator", desc: "Model Low/Medium/High revenue scenarios." },
  { to: "/reports", label: "Niche Reports", desc: "Browse published niche and country guides." },
];

export default function NotFound() {
  useEffect(() => {
    document.title = "Page Not Found (404) | UntappedRPM";
    // SEOHead has no noindex support, so set robots meta directly and
    // restore the default when leaving this page.
    let meta = document.querySelector('meta[name="robots"]');
    const created = !meta;
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "robots");
      document.head.appendChild(meta);
    }
    const previous = meta.getAttribute("content");
    meta.setAttribute("content", "noindex, follow");
    return () => {
      if (created) meta.remove();
      else if (previous) meta.setAttribute("content", previous);
    };
  }, []);

  return (
    <PageContainer className="space-y-8 py-14">
      <div className="mx-auto max-w-2xl space-y-3 text-center">
        <Compass className="mx-auto h-10 w-10 text-blue-600" aria-hidden="true" />
        <p className="text-sm font-bold uppercase tracking-wider text-blue-600">404</p>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
          This page could not be found
        </h1>
        <p className="text-sm text-slate-600 sm:text-base">
          The link may be old, or the page may have moved. The niche research tools below are all
          still here and free.
        </p>
      </div>

      <nav aria-label="Helpful links" className="mx-auto grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2">
        {LINKS.map((link) => (
          <Link key={link.to} to={link.to} className="group block min-w-0">
            <Card className="h-full transition group-hover:border-blue-400" padding="p-5">
              <span className="flex items-center justify-between gap-2 text-base font-bold text-slate-900 group-hover:text-blue-600">
                {link.label}
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </span>
              <span className="mt-1 block text-sm text-slate-600">{link.desc}</span>
            </Card>
          </Link>
        ))}
      </nav>
    </PageContainer>
  );
}
