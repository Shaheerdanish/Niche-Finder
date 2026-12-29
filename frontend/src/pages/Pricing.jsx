import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Check, Minus } from "lucide-react";
import PageContainer from "../components/layout/PageContainer";
import SEOHead from "../components/seo/SEOHEAD";
import Card from "../components/common/Card";
import Badge from "../components/common/Badge";
import EmailCapture from "../components/common/EmailCapture";
import { trackEvent } from "../utils/analytics";

const FEATURES = [
  ["Niche discovery workspace (US, UK, CA, EU)", true, true],
  ["Opportunity Score + Evidence Confidence", true, true],
  ["RPM & revenue simulator (modeled scenarios)", true, true],
  ["Compare niches side by side", true, true],
  ["Watchlist & research history (this browser)", true, true],
  ["Public niche reports & country guides", true, true],
  ["Saved comparisons synced across devices", false, true],
  ["Keyword volume & CPC imports (CSV)", false, true],
  ["Competitor gap analysis with saved history", false, true],
  ["Email alerts for new niches in your markets", false, true],
  ["Bulk CSV export of scored niches", false, true],
  ["Priority support", false, true],
];

const FAQS = [
  {
    q: "Can I pay for Pro today?",
    a: "Not yet. Pro is not launched and no payment is taken on this page. Join the waitlist and we'll email you before it opens, with founding-member pricing if we offer it.",
  },
  {
    q: "What will Pro cost?",
    a: "The planned price is $19/month. That may change before launch; joining the waitlist does not commit you to anything.",
  },
  {
    q: "Will Pro guarantee profitable niches or RPM?",
    a: "No. UntappedRPM scores and RPM figures are illustrative models, not guarantees of traffic or earnings. Pro is planned to add more observed data (keyword imports, competitor history) so Evidence Confidence can rise — the final decision and validation are always yours.",
  },
  {
    q: "Is the free plan actually free?",
    a: "Yes. Discovery, scoring, comparison, the RPM simulator, and public reports are free today, supported by advertising.",
  },
];

function FeatureCell({ included, label }) {
  return included ? (
    <span className="inline-flex items-center gap-1 text-emerald-700">
      <Check className="h-4 w-4" aria-hidden="true" />
      <span className="sr-only">{label}: included</span>
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 text-slate-400">
      <Minus className="h-4 w-4" aria-hidden="true" />
      <span className="sr-only">{label}: not included</span>
    </span>
  );
}

export default function Pricing() {
  useEffect(() => {
    trackEvent("pricing_view", { source: "pricing" });
  }, []);

  return (
    <PageContainer className="space-y-10 py-8">
      <SEOHead
        title="Pricing — Free Plan & Pro Waitlist ($19/mo planned) | UntappedRPM"
        description="UntappedRPM is free today: niche discovery, Opportunity Score, Evidence Confidence, and RPM simulator. Pro ($19/month planned) is waitlist-only — no payment taken."
        canonicalPath="/pricing"
      />

      <div className="mx-auto max-w-3xl space-y-3 text-center">
        <Badge tone="blue">Free today · Pro waitlist open</Badge>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          UntappedRPM Pricing
        </h1>
        <p className="text-sm text-slate-600 sm:text-base">
          Short answer: everything on UntappedRPM is free right now. A Pro plan is planned at{" "}
          <strong className="text-slate-900">$19/month</strong> with deeper observed data and saved
          research — it is not launched yet, so this page only collects waitlist emails and takes
          no payment.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <Card className="space-y-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Free</h2>
            <p className="mt-1 text-3xl font-extrabold text-slate-900">
              $0 <span className="text-sm font-medium text-slate-500">forever</span>
            </p>
            <p className="mt-1 text-sm text-slate-600">
              For validating whether a country-isolated niche idea is worth building.
            </p>
          </div>
          <Link
            to="/discover"
            onClick={() => trackEvent("cta_click", { cta_location: "pricing_free_discover" })}
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Start Discovering Free
          </Link>
        </Card>

        <Card className="space-y-4 border-blue-300 ring-1 ring-blue-200">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-slate-900">Pro</h2>
              <Badge tone="amber">Waitlist — not launched</Badge>
            </div>
            <p className="mt-1 text-3xl font-extrabold text-slate-900">
              $19 <span className="text-sm font-medium text-slate-500">/ month (planned)</span>
            </p>
            <p className="mt-1 text-sm text-slate-600">
              For publishers who want observed keyword/competitor data and research that follows
              them across devices.
            </p>
          </div>
          <a
            href="#pro-waitlist"
            onClick={() => trackEvent("cta_click", { cta_location: "pricing_pro_waitlist" })}
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
          >
            Join the Pro Waitlist
          </a>
        </Card>
      </div>

      <Card padding="p-0" className="overflow-x-auto">
        <table className="w-full min-w-[520px] text-left text-sm">
          <caption className="px-4 pt-4 text-left text-base font-bold text-slate-900">
            Free vs Pro feature comparison
          </caption>
          <thead className="border-b border-slate-200 text-xs uppercase text-slate-500">
            <tr>
              <th scope="col" className="px-4 py-3">Feature</th>
              <th scope="col" className="px-4 py-3">Free</th>
              <th scope="col" className="px-4 py-3">Pro (planned)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {FEATURES.map(([feature, free, pro]) => (
              <tr key={feature} className="hover:bg-slate-50">
                <th scope="row" className="px-4 py-3 font-medium text-slate-800">
                  {feature}
                </th>
                <td className="px-4 py-3">
                  <FeatureCell included={free} label={`Free — ${feature}`} />
                </td>
                <td className="px-4 py-3">
                  <FeatureCell included={pro} label={`Pro — ${feature}`} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <div id="pro-waitlist" className="scroll-mt-24">
        <EmailCapture
          formName="pro-waitlist"
          heading="Join the Pro waitlist"
          description="Be first to know when Pro launches at the planned $19/month. No payment, no commitment — just one launch email."
          cta="Join Waitlist"
          source="pricing"
        />
      </div>

      <section className="space-y-4" aria-labelledby="pricing-faq">
        <h2 id="pricing-faq" className="text-xl font-bold text-slate-900">
          Pricing FAQ
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {FAQS.map((item) => (
            <Card key={item.q} padding="p-5">
              <h3 className="text-sm font-bold text-slate-900">{item.q}</h3>
              <p className="mt-1.5 text-sm text-slate-600">{item.a}</p>
            </Card>
          ))}
        </div>
        <p className="text-xs text-slate-500">
          Illustrative only: Opportunity Scores, Evidence Confidence, and RPM/revenue figures on
          UntappedRPM are modeled estimates, not guaranteed earnings or investment advice. See our{" "}
          <Link to="/disclaimer" className="font-semibold text-blue-600 hover:underline">
            Disclaimer
          </Link>{" "}
          and{" "}
          <Link to="/methodology" className="font-semibold text-blue-600 hover:underline">
            Methodology
          </Link>
          .
        </p>
      </section>
    </PageContainer>
  );
}
