import { Link } from "react-router-dom";
import PageContainer from "./PageContainer";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-100/60 py-10 text-sm text-slate-600">
      <PageContainer>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="font-semibold text-slate-900"><span aria-hidden="true" className="mr-2 inline-block h-2.5 w-2.5 border border-slate-900 bg-[#facc15]" />UntappedRPM</p>
            <p className="mt-0.5 text-xs font-medium text-slate-500">Free High-RPM Niche Finder for Tier-1 Markets</p>
            <p className="mt-1 max-w-md text-xs text-slate-500">
              Built by TOM (Founder), one person, in public. All RPM and revenue figures are
              illustrative estimates, not guaranteed earnings.
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Corrections or questions:{" "}
              <a href="mailto:shaheerdanish73@gmail.com" className="font-medium text-blue-700 underline underline-offset-4">shaheerdanish73@gmail.com</a>
              {" "}· Last site update 30 Dec 2026
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-medium text-slate-600">
            <Link to="/discover" className="inline-flex min-h-[40px] items-center hover:text-slate-900">Discover</Link>
            <Link to="/pricing" className="inline-flex min-h-[40px] items-center hover:text-slate-900">Pricing</Link>
            <Link to="/about" className="inline-flex min-h-[40px] items-center hover:text-slate-900">About</Link>
            <Link to="/methodology" className="inline-flex min-h-[40px] items-center hover:text-slate-900">Methodology</Link>
            <Link to="/data-sources" className="inline-flex min-h-[40px] items-center hover:text-slate-900">Data Sources</Link>
            <Link to="/disclaimer" className="inline-flex min-h-[40px] items-center hover:text-slate-900">Disclaimer</Link>
            <Link to="/privacy-policy" className="inline-flex min-h-[40px] items-center hover:text-slate-900">Privacy</Link>
            <Link to="/terms-of-service" className="inline-flex min-h-[40px] items-center hover:text-slate-900">Terms</Link>
            <Link to="/contact" className="inline-flex min-h-[40px] items-center hover:text-slate-900">Contact</Link>
            <button type="button" onClick={() => window.dispatchEvent(new CustomEvent("untappedrpm-open-consent"))} className="inline-flex min-h-[40px] cursor-pointer items-center hover:text-slate-900">Cookie settings</button>
          </nav>
        </div>
      </PageContainer>
    </footer>
  );
}
