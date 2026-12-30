import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageContainer from "../components/layout/PageContainer";
import SEOHead from "../components/seo/SEOHEAD";
import Button from "../components/common/Button";
import EmailCapture from "../components/common/EmailCapture";
import { trackEvent } from "../utils/analytics";
import { DEFAULT_COUNTRIES, INDUSTRIES, PUBLIC_NICHE_PAGES } from "../data/publicNiches";
import { getReportScore } from "../data/reportScores";

// Short ledger names for the hero table; full titles live on the reports.
const LEDGER_NAMES = {
  "uk-freelance-tax-calculator": "UK freelance tax & IR35",
  "us-insurance-deductible-calculator": "US insurance deductible",
  "ca-mortgage-land-transfer-calculator": "Canada mortgage & land transfer",
  "de-b2b-saas-vat-invoice-generator": "Germany VAT invoice",
  "us-llc-formation-cost-estimator": "US LLC formation cost",
  "eu-remote-work-tax-comparison": "EU remote-work tax",
};

const HOW_IT_WORKS = [
  ["Pick a country first.", "A niche that pays in the US can be worthless in Spain. Every score is for one country only.", "Safeguard: check the local authority (HMRC, IRS, CRA, BZSt). Risk if skipped: you build for rules that do not exist in that market."],
  ["Look at the problem, not the keyword.", "These are calculators people search for when money is already on the table — tax, insurance, mortgages.", "Safeguard: name the payer (advertiser or affiliate) before building. Risk: traffic with nobody bidding on it."],
  ["Check how much evidence there is.", "Every score sits next to an Evidence Confidence number. If the data is thin, it says so, in the open.", "Safeguard: validate demand with your own keyword data. Risk: a high score on 20% evidence is a candidate, not proof."],
  ["Run the RPM maths yourself.", "Low, medium and high scenarios by traffic, assumptions printed next to the numbers.", "Safeguard: model the low scenario first. Risk: planning on the high number and earning the low one."],
];

const FAQS = [
  {
    q: "Are RPM and revenue figures guaranteed?",
    a: "No. All RPM and monthly revenue numbers are illustrative scenarios based on Tier-1 industry benchmarks, traffic volume, and ad density - not guaranteed ad earnings.",
  },
  {
    q: "Why does UntappedRPM separate Opportunity Score from Evidence Confidence?",
    a: "A niche can look attractive on paper while lacking verified keyword or competitor data. Evidence Confidence shows how much real data backs the score.",
  },
  {
    q: "Which countries are supported?",
    a: "UntappedRPM isolates research by country across the US, UK, Canada, Germany, France, Netherlands, and Spain so markets are never mixed.",
  },
];

export default function Home() {
  const navigate = useNavigate();
  const [industry, setIndustry] = useState("Personal Finance");
  const [country, setCountry] = useState("US");

  useEffect(() => {
    document.title = "UntappedRPM — Free High-RPM Niche Finder (US, UK, CA, EU)";
  }, []);

  function handleStart(e) {
    e.preventDefault();
    // No free-text industry in the event — location + preset country only.
    trackEvent("cta_click", { cta_location: "home_hero_discover", country });
    const params = new URLSearchParams({
      industry: industry.trim() || "Personal Finance",
      country,
    });
    navigate(`/discover?${params.toString()}`);
  }

  return (
    <div className="pb-4">
      <SEOHead title="UntappedRPM — Free High-RPM Niche Finder (US, UK, CA, EU)" description="Research country-isolated website niches solving real-world problems in the USA, UK, Canada, and Europe. Compare Evidence Confidence and illustrative RPM scenarios — not guaranteed earnings." canonicalPath="/" />

      {/* Hero: argument on the left, the actual ledger on the right. */}
      <section className="border-b border-slate-300">
        <PageContainer>
          <div className="grid gap-10 py-12 sm:py-16 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-6 lg:pr-6">
              <p className="font-mono text-xs text-slate-500">
                Free niche research · US, UK, Canada, EU · updated 30 Dec 2026
              </p>
              <h1 className="mt-4 text-4xl font-bold leading-[1.08] text-slate-900 sm:text-5xl">
                Pick the niche before you build the site.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-700">
                Most people write for six months, then find out their niche — or
                their country — barely pays. UntappedRPM scores calculator and
                tool niches country by country, shows the RPM scenario, and
                prints how much evidence is actually behind each score.
              </p>
              <p className="mt-4 border-l-4 border-[#facc15] pl-3 text-sm leading-relaxed text-slate-700">
                Right now: <strong className="text-slate-900">6 reports, scores 71–78/100, evidence confidence 20% (low)</strong>,
                illustrative RPM <strong className="text-slate-900">$18–$80 USD</strong> per 1,000 pageviews.
                UK reports are about £ income and EU reports about € rules, but RPM is modelled in USD —
                we do not invent £/€ earnings. Blunt trade-off: high score + low evidence = candidate, not proof.
                Search volume is not measured yet.
              </p>

              <form onSubmit={handleStart} className="mt-8">
                <label htmlFor="home-industry" className="text-sm font-semibold text-slate-900">
                  Start with an industry
                </label>
                <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                  <input
                    id="home-industry"
                    type="text"
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    placeholder="e.g. Solar Energy, Pet Insurance"
                    className="min-h-[46px] min-w-0 flex-1 rounded-md border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 outline-none focus:border-blue-600"
                  />
                  <Button type="submit" size="lg">
                    Discover niches <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </form>

              <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
                {INDUSTRIES.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setIndustry(item)}
                    className={`min-h-[36px] cursor-pointer text-[13px] underline-offset-4 hover:underline ${
                      industry === item ? "font-semibold text-blue-700 underline" : "text-slate-600"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-1.5">
                <span className="mr-1 text-[13px] text-slate-500">Country:</span>
                {DEFAULT_COUNTRIES.map((c) => (
                  <button
                    key={c.code}
                    type="button"
                    onClick={() => setCountry(c.code)}
                    aria-pressed={country === c.code}
                    className={`min-h-[36px] cursor-pointer rounded-md border px-3 py-1.5 font-mono text-xs font-semibold ${
                      country === c.code
                        ? "border-slate-900 bg-slate-900 text-white"
                        : "border-slate-300 bg-white text-slate-700 hover:border-slate-500"
                    }`}
                  >
                    {c.code}
                  </button>
                ))}
              </div>
            </div>

            {/* The ledger: real reports, real scores, honest confidence. */}
            <div className="lg:col-span-6 lg:pt-10">
              <div className="border border-slate-300 bg-white">
                <div className="flex items-baseline justify-between border-b border-slate-200 px-4 py-3">
                  <h2 className="text-base font-bold text-slate-900">The current ledger</h2>
                  <span className="font-mono text-[11px] text-slate-500">checked 30 Dec 2026</span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-[13px]">
                    <thead>
                      <tr className="border-b border-slate-200 font-mono text-[11px] uppercase tracking-wide text-slate-500">
                        <th className="px-4 py-2 font-medium">Niche report</th>
                        <th className="px-2 py-2 text-right font-medium">Score</th>
                        <th className="px-2 py-2 text-right font-medium">Evidence</th>
                        <th className="px-4 py-2 text-right font-medium">Est. RPM</th>
                      </tr>
                    </thead>
                    <tbody>
                      {PUBLIC_NICHE_PAGES.map((page) => {
                        const score = getReportScore(page.slug);
                        return (
                          <tr key={page.slug} className="border-b border-slate-100 last:border-0 hover:bg-slate-50">
                            <td className="px-4 py-2.5">
                              <Link to={page.path} className="font-medium text-slate-900 underline-offset-4 hover:text-blue-700 hover:underline">
                                {LEDGER_NAMES[page.slug] || page.title}
                              </Link>
                              <span className="block text-xs text-slate-500">{page.countryName || page.country}</span>
                            </td>
                            <td className="px-2 py-2.5 text-right font-mono font-semibold text-slate-900">
                              {score ? `${score.opportunity_score}/100` : "—"}
                            </td>
                            <td className="px-2 py-2.5 text-right font-mono text-slate-600">
                              {score ? `${score.evidence_confidence}%` : "—"}
                            </td>
                            <td className="px-4 py-2.5 text-right font-mono text-slate-600">{page.estRpm}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                <p className="border-t border-slate-200 px-4 py-3 text-xs leading-relaxed text-slate-600">
                  Evidence is 20% on every report right now. That is not a bug —
                  search volume is not measured yet, so we refuse to print a
                  confidence number we cannot back.{" "}
                  <Link to="/methodology" className="font-medium text-blue-700 underline underline-offset-4">
                    How scoring works
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* How it works: a ruled list, read top to bottom. */}
      <PageContainer>
        <div className="grid gap-8 py-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-2xl font-bold text-slate-900">How I research a niche</h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600">
              Four checks, in this order. If a niche fails the country check or
              the evidence check, the RPM number does not matter.
            </p>
          </div>
          <ol className="lg:col-span-8">
            {HOW_IT_WORKS.map(([title, desc, safeguard], i) => (
              <li key={title} className="grid gap-1 border-t border-slate-300 py-5 first:border-t-0 first:pt-0 sm:grid-cols-12 sm:gap-4">
                <span className="font-mono text-sm font-semibold text-blue-700 sm:col-span-1">{i + 1}.</span>
                <h3 className="text-base font-bold text-slate-900 sm:col-span-4">{title}</h3>
                <div className="sm:col-span-7">
                  <p className="text-sm leading-relaxed text-slate-600">{desc}</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-slate-500">{safeguard}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </PageContainer>

      {/* Reports index */}
      <section className="border-y border-slate-300 bg-white">
        <PageContainer>
          <div className="py-12">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Reports, in full — UK, US, Canada, Germany &amp; EU</h2>
                <p className="mt-1 text-sm text-slate-600">Six country-isolated reports. RPM is an illustrative USD scenario, not earnings; evidence confidence is low (20%) until search volume is measured.</p>
              </div>
              <Link to="/discover" className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700 underline-offset-4 hover:underline">
                Open the discovery workspace <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-6">
              {PUBLIC_NICHE_PAGES.map((page) => (
                <Link
                  key={page.slug}
                  to={page.path}
                  className="group grid gap-1 border-t border-slate-200 py-4 first:border-t-0 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                >
                  <span className="font-mono text-xs font-semibold uppercase tracking-wide text-slate-500 sm:col-span-2">
                    {page.countryName || page.country}
                  </span>
                  <span className="sm:col-span-7">
                    <span className="text-base font-bold text-slate-900 group-hover:text-blue-700">{page.title}</span>
                    <span className="mt-0.5 block text-sm text-slate-600">{page.problem}</span>
                  </span>
                  <span className="font-mono text-[13px] text-slate-600 sm:col-span-3 sm:text-right">
                    {page.estRpm} RPM
                    {getReportScore(page.slug) ? (
                      <span className="block text-xs text-slate-500">
                        Score {getReportScore(page.slug).opportunity_score}/100 · Evidence {getReportScore(page.slug).evidence_confidence}% (low)
                      </span>
                    ) : null}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Founder note + principles */}
      <PageContainer>
        <div className="grid gap-10 py-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-bold text-slate-900">Why this exists</h2>
            <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-slate-700">
              <p>
                I kept seeing the same story: someone builds a site around a
                topic they like, works on it for months, and only then learns
                the advertisers in that niche — in that country — pay almost
                nothing. The traffic was real. The money was never there.
              </p>
              <p>
                So UntappedRPM works backwards. Country first, then the
                problem people already pay to solve, then the evidence, then
                the RPM maths. Where the data is thin, the page says so
                instead of dressing a guess up as a score.
              </p>
              <p className="font-mono text-sm text-slate-600">— TOM, founder</p>
            </div>
          </div>
          <div className="lg:col-span-5 lg:pt-12">
            <ul className="space-y-4 border-l-2 border-slate-300 pl-5 text-sm leading-relaxed text-slate-700">
              <li><strong className="text-slate-900">One country at a time.</strong> US, UK, Canada, Germany, France, Netherlands and Spain are researched separately, never averaged together.</li>
              <li><strong className="text-slate-900">Confidence printed next to every score.</strong> Opportunity without evidence is just an opinion.</li>
              <li><strong className="text-slate-900">Ranges, not promises.</strong> Low / medium / high RPM scenarios with the assumptions shown.</li>
            </ul>
          </div>
        </div>
      </PageContainer>

      <PageContainer>
        <EmailCapture
          formName="nichepulse-email"
          heading="New niche reports, by email"
          description="When a new country report is checked and published, I send it. Occasional, no spam, unsubscribe anytime."
          cta="Subscribe free"
          source="home"
        />
      </PageContainer>

      {/* FAQ */}
      <PageContainer>
        <div className="grid gap-8 py-14 lg:grid-cols-12">
          <h2 className="text-2xl font-bold text-slate-900 lg:col-span-4">Questions people ask</h2>
          <dl className="lg:col-span-8">
            {FAQS.map((item) => (
              <div key={item.q} className="border-t border-slate-300 py-5 first:border-t-0 first:pt-0">
                <dt className="text-[15px] font-bold text-slate-900">{item.q}</dt>
                <dd className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600">{item.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </PageContainer>
    </div>
  );
}
