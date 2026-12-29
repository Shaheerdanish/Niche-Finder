import { useEffect, useRef, useState } from "react";
import { Calculator, DollarSign, Info } from "lucide-react";
import PageContainer from "../components/layout/PageContainer";
import SEOHead from "../components/seo/SEOHEAD";
import Card from "../components/common/Card";
import Badge from "../components/common/Badge";
import AdSlot from "../components/common/AdSlot";
import EmailCapture from "../components/common/EmailCapture";
import { DEFAULT_COUNTRIES } from "../data/publicNiches";
import { trackEvent } from "../utils/analytics";

const INDUSTRY_RPM_BENCHMARKS = {
  "Insurance": { low: 40, med: 55, high: 80 },
  "Personal Finance": { low: 35, med: 45, high: 60 },
  "Legal": { low: 30, med: 42, high: 60 },
  "Real Estate": { low: 20, med: 32, high: 50 },
  "B2B SaaS": { low: 20, med: 30, high: 40 },
  "Health & Fitness": { low: 18, med: 26, high: 40 },
  "Home Improvement": { low: 15, med: 22, high: 30 },
  "Remote Work Tools": { low: 15, med: 20, high: 25 },
};

const COUNTRY_MULTIPLIER = {
  US: 1.0,
  CA: 0.82,
  UK: 0.85,
  DE: 0.72,
  NL: 0.7,
  FR: 0.65,
  ES: 0.55,
};

const DENSITY_MULTIPLIER = {
  light: 0.8,
  standard: 1.0,
  high: 1.2,
};

function sanitizeNonNeg(val, fallback = 0) {
  const num = Number(val);
  return Number.isFinite(num) ? Math.max(0, num) : fallback;
}

export default function RevenueSimulatorPage() {
  const [country, setCountry] = useState("US");
  const [industry, setIndustry] = useState("Personal Finance");
  const [pageviews, setPageviews] = useState(50000);
  const [adDensity, setAdDensity] = useState("standard");
  const [customRpm, setCustomRpm] = useState("");
  const [operatingCosts, setOperatingCosts] = useState(20);
  const [affiliateRevenue, setAffiliateRevenue] = useState(0);

  useEffect(() => {
    document.title = "Website RPM & Profitability Simulator | UntappedRPM";
  }, []);

  // GA4 calculator events: first interaction = start; debounced settle =
  // complete. Only preset country/industry + a pageviews bucket are sent —
  // never the exact figures a visitor typed.
  const calcStartedRef = useRef(false);
  const calcTouchedRef = useRef(false);
  useEffect(() => {
    if (!calcTouchedRef.current) return undefined;
    const timer = setTimeout(() => {
      const pv = sanitizeNonNeg(pageviews, 0);
      trackEvent("calculator_complete", {
        country,
        industry,
        pageviews_bucket:
          pv < 10000 ? "under_10k" : pv < 50000 ? "10k_50k" : pv < 200000 ? "50k_200k" : "200k_plus",
      });
    }, 1500);
    return () => clearTimeout(timer);
  }, [country, industry, pageviews, adDensity, customRpm, operatingCosts, affiliateRevenue]);

  function markCalculatorStart() {
    calcTouchedRef.current = true;
    if (!calcStartedRef.current) {
      calcStartedRef.current = true;
      trackEvent("calculator_start", { country, industry });
    }
  }

  const bench = INDUSTRY_RPM_BENCHMARKS[industry];
  const geoMult = COUNTRY_MULTIPLIER[country] ?? 0.7;
  const densMult = DENSITY_MULTIPLIER[adDensity] ?? 1.0;

  const safePageviews = sanitizeNonNeg(pageviews, 0);
  const safeAffiliate = sanitizeNonNeg(affiliateRevenue, 0);
  const safeCosts = sanitizeNonNeg(operatingCosts, 0);
  const hasCustomRpm = customRpm !== "" && Number.isFinite(Number(customRpm));
  const safeCustomRpm = hasCustomRpm ? Math.max(0, Number(customRpm)) : null;

  const baseMed = safeCustomRpm !== null ? safeCustomRpm : bench.med * geoMult * densMult;
  const rpmLow = safeCustomRpm !== null ? baseMed * 0.75 : bench.low * geoMult * densMult;
  const rpmMed = baseMed;
  const rpmHigh = safeCustomRpm !== null ? baseMed * 1.25 : bench.high * geoMult * densMult;

  const calcScenario = (rpm) => {
    const safeRpm = sanitizeNonNeg(rpm, 0);
    const adGross = (safePageviews / 1000) * safeRpm;
    const totalGross = adGross + safeAffiliate;
    const net = totalGross - safeCosts;
    return {
      rpm: safeRpm.toFixed(2),
      adGross: adGross.toFixed(2),
      totalGross: totalGross.toFixed(2),
      net: net.toFixed(2),
    };
  };

  const scenarios = [
    { name: "Low Scenario", tone: "neutral", ...calcScenario(rpmLow) },
    { name: "Medium Scenario", tone: "blue", ...calcScenario(rpmMed) },
    { name: "High Scenario", tone: "green", ...calcScenario(rpmHigh) },
  ];

  return (
    <PageContainer className="py-8 space-y-6">
      <SEOHead title="Website RPM & Profitability Simulator | UntappedRPM" description="Model Low, Medium, and High display-ad RPM, affiliate income, and operating costs across Tier-1 countries. Illustrative scenarios, not guaranteed earnings." canonicalPath="/website-rpm-calculator" />
      <div className="space-y-2">
        <Badge tone="blue">Hypothetical Model</Badge>
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
          Website Revenue & Profitability Simulator
        </h1>
        <p className="text-sm text-slate-600">
          Model gross display-ad revenue, optional affiliate/lead-gen income, and monthly operating costs across Low, Medium, and High scenarios.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 [&>*]:min-w-0">
        <Card className="space-y-4 lg:col-span-1">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <Calculator className="h-4 w-4 text-blue-600" />
            Traffic & Cost Assumptions
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600">Target Country</label>
            <select
              value={country}
              onChange={(e) => { markCalculatorStart(); setCountry(e.target.value); }}
              className="mt-1 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              {DEFAULT_COUNTRIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code} - {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600">Industry Benchmark</label>
            <select
              value={industry}
              onChange={(e) => { markCalculatorStart(); setIndustry(e.target.value); }}
              className="mt-1 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              {Object.keys(INDUSTRY_RPM_BENCHMARKS).map((ind) => (
                <option key={ind} value={ind}>
                  {ind}
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="pageviews-input" className="text-xs font-semibold text-slate-600">
                Monthly Pageviews
              </label>
              <input
                id="pageviews-input"
                type="number"
                min="0"
                step="1000"
                value={safePageviews}
                onChange={(e) => { markCalculatorStart(); setPageviews(sanitizeNonNeg(e.target.value, 0)); }}
                className="w-28 rounded-lg border border-slate-300 px-2.5 py-1 text-right text-xs font-semibold text-blue-600"
              />
            </div>
            <input
              type="range"
              min="5000"
              max="500000"
              step="5000"
              value={Math.min(500000, Math.max(5000, safePageviews))}
              onChange={(e) => { markCalculatorStart(); setPageviews(sanitizeNonNeg(e.target.value, 5000)); }}
              className="mt-2 w-full accent-blue-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600">Ad Density</label>
            <div className="mt-1 grid grid-cols-3 gap-2">
              {["light", "standard", "high"].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => { markCalculatorStart(); setAdDensity(d); }}
                  className={`cursor-pointer min-h-[40px] rounded-lg py-2 text-xs font-medium capitalize ${
                    adDensity === d
                      ? "bg-blue-600 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600">
              Custom Page RPM (USD, optional)
            </label>
            <input
              type="number"
              min="0"
              step="0.5"
              value={customRpm}
              onChange={(e) => {
                markCalculatorStart();
                const raw = e.target.value;
                if (raw === "") {
                  setCustomRpm("");
                } else {
                  setCustomRpm(String(sanitizeNonNeg(raw, 0)));
                }
              }}
              placeholder={`Auto (${rpmMed.toFixed(2)})`}
              className="mt-1 min-h-[44px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600">
              Separate Affiliate / Lead-Gen Revenue ($/mo)
            </label>
            <input
              type="number"
              min="0"
              value={safeAffiliate}
              onChange={(e) => { markCalculatorStart(); setAffiliateRevenue(sanitizeNonNeg(e.target.value, 0)); }}
              className="mt-1 min-h-[44px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <p className="mt-1 text-[11px] text-slate-500">
              Enter only non-display-ad earnings so RPM is not double-counted.
            </p>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600">
              Monthly Operating Costs ($/mo)
            </label>
            <input
              type="number"
              min="0"
              value={safeCosts}
              onChange={(e) => { markCalculatorStart(); setOperatingCosts(sanitizeNonNeg(e.target.value, 0)); }}
              className="mt-1 min-h-[44px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        </Card>

        <div className="space-y-4 lg:col-span-2">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {scenarios.map((s) => (
              <Card key={s.name} className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase text-slate-500">{s.name}</span>
                  <Badge tone={s.tone}>${s.rpm} RPM</Badge>
                </div>

                <div>
                  <div className="text-xs text-slate-500">Estimated Net Revenue</div>
                  <div className="mt-0.5 flex items-center text-2xl font-extrabold text-slate-900">
                    <DollarSign className="h-5 w-5 text-emerald-600" />
                    {s.net}
                  </div>
                </div>

                <div className="space-y-1 border-t border-slate-100 pt-2 text-xs text-slate-600">
                  <div className="flex justify-between">
                    <span>Display Ad Gross:</span>
                    <span className="font-medium">${s.adGross}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Total Gross:</span>
                    <span className="font-medium">${s.totalGross}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Operating Costs:</span>
                    <span className="font-medium text-rose-600">-${safeCosts.toFixed(2)}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <Card className="bg-slate-50 text-xs text-slate-600 flex gap-2.5">
            <Info className="h-4 w-4 shrink-0 text-blue-600 mt-0.5" />
            <p>
              <strong>Illustrative calculation only.</strong> Formula:{" "}
              <code className="break-all">Net Revenue = ((Pageviews / 1,000) x Page RPM) + Affiliate Revenue - Operating Costs</code>.
              Actual results depend on traffic quality, user country, ad network, content format, and seasonality.
            </p>
          </Card>

          {/* Non-intrusive Ad Placement */}
          <AdSlot adKey="5e840e042f1a82bc83a912ad716a1630" width={300} height={250} />
        </div>
      </div>

      <EmailCapture
        formName="nichepulse-email"
        heading="Want niche ideas matched to these RPM ranges?"
        description="Get occasional country-isolated niche ideas and calculator updates by email. No spam, unsubscribe anytime."
        cta="Subscribe Free"
        source="rpm-calculator"
      />
    </PageContainer>
  );
}
