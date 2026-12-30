import { useEffect } from "react";
import { Link } from "react-router-dom";
import PageContainer from "../components/layout/PageContainer";
import SEOHead from "../components/seo/SEOHEAD";
import Card from "../components/common/Card";

export default function About() {
  useEffect(() => {
    document.title = "About UntappedRPM";
  }, []);

  return (
    <PageContainer className="py-8 space-y-6">
      <SEOHead title="About UntappedRPM | UntappedRPM" description="About UntappedRPM: founded by TOM, publishing country-isolated, high-RPM website niche research by UntappedRPM Research with transparent evidence and illustrative RPM scenarios." canonicalPath="/about" />
      <div>
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">About UntappedRPM</h1>
        <p className="mt-1 text-sm text-slate-600">
          Transparent niche discovery and revenue modeling for builders targeting Tier-1 markets.
        </p>
      </div>

      <Card className="space-y-3 text-sm text-slate-700">
        <p>
          UntappedRPM helps website builders identify practical calculator and utility niches across
          the United States, United Kingdom, Canada, Germany, France, Netherlands, and Spain.
        </p>
        <p>
          Instead of hiding assumptions behind a single black-box number, UntappedRPM separates
          opportunity scoring, evidence confidence, and Low/Medium/High RPM scenarios.
        </p>
      </Card>

      <Card className="space-y-3 text-sm text-slate-700">
        <h2 className="text-lg font-bold text-slate-900">Who publishes UntappedRPM</h2>
        <p>
          UntappedRPM was founded by <strong>TOM (Founder)</strong>, who reviews the site's
          published niche reports and country guides. Research is published under the{" "}
          <strong>UntappedRPM Research</strong> byline, and each report and guide shows its
          author, reviewer, and review date so readers can judge how current it is.
        </p>
        <p>
          Reports are built country by country: tax, currency, and business rules are never
          blended across markets, and each report names the public authority — for example HMRC,
          the IRS, or the CRA — whose current guidance its rules should be checked against.
        </p>
        <p>
          RPM figures on UntappedRPM are illustrative modeled benchmarks for planning. They are
          not observed earnings for any specific website and are never a guarantee of income.
          How scores and scenarios are produced is documented in the{" "}
          <Link to="/methodology" className="font-semibold text-blue-600 hover:underline">
            methodology
          </Link>{" "}
          and{" "}
          <Link to="/data-sources" className="font-semibold text-blue-600 hover:underline">
            data sources
          </Link>{" "}
          pages, and published research is collected in the{" "}
          <Link to="/reports" className="font-semibold text-blue-600 hover:underline">
            reports index
          </Link>
          .
        </p>
      </Card>
      <Card className="space-y-3 text-sm text-slate-700">
        <h2 className="text-lg font-bold text-slate-900">Recent updates</h2>
        <ul className="space-y-2">
          <li><time dateTime="2026-12-30" className="font-mono text-xs text-slate-500">30 Dec 2026</time> — Report evidence re-checked against HMRC, IRS, CRA and BZSt; consent banner and static legal pages live.</li>
          <li><time dateTime="2026-12-19" className="font-mono text-xs text-slate-500">19 Dec 2026</time> — First six niche reports published.</li>
        </ul>
        <p>Contact TOM directly: <a href="mailto:shaheerdanish73@gmail.com" className="font-medium text-blue-700 underline underline-offset-4">shaheerdanish73@gmail.com</a></p>
      </Card>
    </PageContainer>
  );
}
