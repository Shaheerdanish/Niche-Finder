import { Link } from "react-router-dom";
import PageContainer from "./PageContainer";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-50 py-10 text-sm text-slate-600">
      <PageContainer>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="font-semibold text-slate-900">NichePulse</p>
            <p className="mt-1 max-w-md text-xs text-slate-500">
              Country-isolated niche research and revenue modeling. All RPM and revenue figures are
              illustrative estimates, not guaranteed earnings.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 text-xs font-medium text-slate-600">
            <Link to="/methodology" className="hover:text-slate-900">Methodology</Link>
            <Link to="/data-sources" className="hover:text-slate-900">Data Sources</Link>
            <Link to="/disclaimer" className="hover:text-slate-900">Disclaimer</Link>
            <Link to="/privacy-policy" className="hover:text-slate-900">Privacy</Link>
            <Link to="/terms-of-service" className="hover:text-slate-900">Terms</Link>
            <Link to="/contact" className="hover:text-slate-900">Contact</Link>
          </div>
        </div>
      </PageContainer>
    </footer>
  );
}
