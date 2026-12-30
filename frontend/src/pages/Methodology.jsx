import { useEffect } from "react";
import { Link } from "react-router-dom";
import PageContainer from "../components/layout/PageContainer";
import SEOHead from "../components/seo/SEOHEAD";
import Card from "../components/common/Card";

const WEIGHTS = [
  ["Search Demand", "20%"],
  ["Advertiser Value", "20%"],
  ["SEO Competitiveness", "20%"],
  ["Problem Severity", "15%"],
  ["Growth & Trends", "10%"],
  ["Monetization Diversity", "10%"],
  ["Geographic Opportunity", "5%"],
];

export default function Methodology() {
  useEffect(() => {
    document.title = "Scoring Methodology | UntappedRPM";
  }, []);

  return (
    <PageContainer className="py-8 space-y-6">
      <SEOHead title="Scoring Methodology & Evidence Model | UntappedRPM" description="Learn how UntappedRPM calculates Opportunity Score (0-100), Evidence Confidence, and country-isolated, illustrative RPM scenarios." canonicalPath="/methodology" />
      <div>
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">Methodology & Scoring</h1>
        <p className="mt-1 text-sm text-slate-600">
          How UntappedRPM separates opportunity potential, evidence confidence, and modeled RPM.
        </p>
        <p className="mt-1 text-xs text-slate-500">
          By UntappedRPM Research · Built and reviewed by TOM (Founder) ·{" "}
          <time dateTime="2026-12-30">30 Dec 2026</time> ·{" "}
          <a href="mailto:shaheerdanish73@gmail.com" className="font-medium text-blue-700 underline underline-offset-4">shaheerdanish73@gmail.com</a>
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Card>
          <h2 className="text-lg font-bold text-slate-900">100-Point Opportunity Model</h2>
          <ul className="mt-4 space-y-2 text-sm text-slate-700">
            {WEIGHTS.map(([name, weight]) => (
              <li key={name} className="flex justify-between border-b border-slate-100 pb-2">
                <span>{name}</span>
                <span className="font-semibold text-slate-900">{weight}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900">Key Safeguards</h2>
          <p className="text-sm text-slate-600">
            <strong>One country at a time.</strong> Action: score each market alone. Safeguard: check HMRC/IRS/CRA/BZSt rules for that country. Risk if skipped: blended averages that fit no real market.
          </p>
          <p className="text-sm text-slate-600">
            <strong>Evidence before confidence.</strong> Action: print Evidence Confidence next to every score. Safeguard: label Estimated vs Verified and date every source check. Risk: a modeled guess dressed as proof.
          </p>
          <p className="text-sm text-slate-600">
            <strong>Ranges, not promises.</strong> Action: show Low/Medium/High RPM in USD. Safeguard: state assumptions; £/€ are local-rule context, not converted earnings. Risk: planning income that never arrives.
          </p>
        </Card>
      </div>


      <Card className="space-y-3 text-sm text-slate-700">
        <h2 className="text-lg font-bold text-slate-900">Exact formula (as implemented in code)</h2>
        <p><strong>Opportunity Score</strong> = Σ (dimension score × weight) ÷ Σ (weights of dimensions that have data). A dimension with no data is <em>excluded</em> and the remaining weights renormalize — missing data is never replaced with a made-up default. Example: if SEO Competitiveness (20%) and Growth (10%) have no data, the other five dimensions are divided by 0.70 instead of 1.00.</p>
        <p><strong>Evidence Confidence</strong> = (observed dimensions + 0.35 × modeled dimensions) ÷ 7 total dimensions. A typical rule-based niche with mostly modeled inputs therefore scores low (~25%) — that is the honest signal that it is a modeled candidate, not a validated opportunity.</p>
        <p><strong>Demand</strong> uses real search volume only when the record has it (score = log-scaled volume). Otherwise it is a labeled modeled proxy from search intent: transactional 74, commercial 70, tool/calculator 68, informational 55. We do not publish search-volume numbers we have not measured.</p>
        <p><strong>RPM scenario</strong> = industry base (e.g. insurance $25/$45/$70 low/medium/high; generic $8/$15/$25) × country multiplier (US 1.00, UK 0.80, CA 0.78, DE 0.70, NL 0.68, FR 0.60, ES 0.45). Always labeled <em>Estimated / modeled</em> — never observed earnings.</p>
        <p><strong>Estimated vs Verified:</strong> authority rule links on each report are verified live on the report's Last Checked date. Scores, RPM and scenarios are estimated/modelled unless a dimension is marked observed. Competition levels are qualitative, backed by named real competitors checked on the stated date — not a keyword-difficulty score.</p>
      </Card>

      <Card className="space-y-3 text-sm text-slate-700">
        <h2 className="text-lg font-bold text-slate-900">Authorship and sources</h2>
        <p>
          Published niche reports and country guides are written by{" "}
          <strong>UntappedRPM Research</strong> and reviewed by <strong>TOM (Founder)</strong>;
          each one shows its review date and names the public authority — for example HMRC, the
          IRS, or the CRA — whose current guidance its country rules should be checked against.
          See{" "}
          <Link to="/about" className="font-semibold text-blue-600 hover:underline">
            About UntappedRPM
          </Link>{" "}
          for who publishes the site,{" "}
          <Link to="/data-sources" className="font-semibold text-blue-600 hover:underline">
            Data Sources
          </Link>{" "}
          for how signals are classified, and the{" "}
          <Link to="/reports" className="font-semibold text-blue-600 hover:underline">
            reports index
          </Link>{" "}
          for the published research itself.
        </p>
      </Card>
      <Card className="space-y-3 text-sm text-slate-700">
        <h2 className="text-lg font-bold text-slate-900">Update log</h2>
        <ul className="space-y-2">
          <li><time dateTime="2026-12-30" className="font-mono text-xs text-slate-500">30 Dec 2026</time> — Evidence sources checked (HMRC, IRS, CRA, BZSt and EU authorities), legal pages made static, cookie consent added, IR35 calculator published.</li>
          <li><time dateTime="2026-12-29" className="font-mono text-xs text-slate-500">29 Dec 2026</time> — Analytics tag fixed so visits are actually counted (consent-gated).</li>
          <li><time dateTime="2026-12-19" className="font-mono text-xs text-slate-500">19 Dec 2026</time> — First six country-isolated niche reports published.</li>
        </ul>
        <p>Found an outdated rule or fee? Email <a href="mailto:shaheerdanish73@gmail.com" className="font-medium text-blue-700 underline underline-offset-4">shaheerdanish73@gmail.com</a> with the country and source; corrections are dated here.</p>
      </Card>
    </PageContainer>
  );
}
