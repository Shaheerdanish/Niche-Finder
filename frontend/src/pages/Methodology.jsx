import { useEffect } from "react";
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
    document.title = "Scoring Methodology | NichePulse";
  }, []);

  return (
    <PageContainer className="py-8 space-y-6">
      <SEOHead title="Scoring Methodology & Evidence Model | NichePulse" description="Learn how NichePulse calculates Opportunity Score (0-100), Evidence Confidence, and country-isolated RPM scenarios." canonicalPath="/methodology" />
      <div>
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">Methodology & Scoring</h1>
        <p className="mt-1 text-sm text-slate-600">
          How NichePulse separates opportunity potential, evidence confidence, and modeled RPM.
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
            <strong>Country Isolation:</strong> Keyword and RPM assumptions are never blended across countries.
          </p>
          <p className="text-sm text-slate-600">
            <strong>Evidence Confidence:</strong> Tracks how much of a score is backed by observed or imported data versus modeled defaults.
          </p>
          <p className="text-sm text-slate-600">
            <strong>RPM Scenarios:</strong> Low, Medium, and High estimates are illustrative projections - never guaranteed ad earnings.
          </p>
        </Card>
      </div>
    </PageContainer>
  );
}
