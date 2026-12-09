import { useEffect } from "react";
import PageContainer from "../components/layout/PageContainer";
import Card from "../components/common/card";

export default function About() {
  useEffect(() => {
    document.title = "About NichePulse";
  }, []);

  return (
    <PageContainer className="py-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">About NichePulse</h1>
        <p className="mt-1 text-sm text-slate-600">
          Transparent niche discovery and revenue modeling for builders targeting Tier-1 markets.
        </p>
      </div>

      <Card className="space-y-3 text-sm text-slate-700">
        <p>
          NichePulse helps website builders identify practical calculator and utility niches across
          the United States, United Kingdom, Canada, Germany, France, Netherlands, and Spain.
        </p>
        <p>
          Instead of hiding assumptions behind a single black-box number, NichePulse separates
          opportunity scoring, evidence confidence, and Low/Medium/High RPM scenarios.
        </p>
      </Card>
    </PageContainer>
  );
}
