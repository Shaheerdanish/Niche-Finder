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

          <div className="flex flex-wrap gap-5 text-xs font-medium text-slate-600">
            <Link to="/discover" className="hover:text-slate-900">Discover</Link>
            <Link to="/compare" className="hover:text-slate-900">Compare</Link>
            <Link to="/methodology" className="hover:text-slate-900">Methodology</Link>
            <Link to="/about" className="hover:text-slate-900">About</Link>
          </div>
        </div>
      </PageContainer>
    </footer>
  );
}
