import { useEffect, useState } from "react";
import {
  BarChart3,
  Download,
  Globe2,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { api } from "./api";

const INDUSTRIES = [
  "Personal Finance",
  "Insurance",
  "Legal",
  "B2B SaaS",
  "Real Estate",
  "Home Improvement",
  "Health & Fitness",
  "Remote Work Tools",
];
const PUBLIC_NICHE_PAGES = [
  {
    slug: "/niches/uk-freelance-tax-calculator",
    title: "UK Freelance Net Income & IR35 Tax Calculator Niche (2026)",
    country: "UK",
    targetKeyword: "high RPM website niches UK 2026",
    estRpm: "$28–$48 USD",
    problem: "UK contractors struggle to estimate net GBP income after HMRC Self-Assessment and IR35 deductions.",
    solution: "Build a free UK Take-Home Pay & IR35 Calculator paired with accounting software affiliates.",
  },
  {
    slug: "/niches/us-insurance-deductible-calculator",
    title: "US Insurance Deductible vs. Premium Break-Even Tool Niche",
    country: "US",
    targetKeyword: "best high RPM insurance website tools USA",
    estRpm: "$40–$80 USD",
    problem: "US auto and homeowners cannot easily calculate how many claim-free years it takes to break even.",
    solution: "Create a 3-slider Deductible Break-Even Simulator monetized with display ads and quote referrals.",
  },
  {
    slug: "/niches/ca-mortgage-land-transfer-calculator",
    title: "Canada Mortgage & Provincial Land Transfer Tax Calculator",
    country: "CA",
    targetKeyword: "Canada personal finance calculator ideas",
    estRpm: "$25–$45 USD",
    problem: "Canadian homebuyers underestimate provincial land transfer taxes and CMHC insurance.",
    solution: "Offer a province-by-province All-In Closing Cost Calculator with mortgage comparison links.",
  },
];

function scoreBadgeStyle(score) {
  if (score >= 80) return "bg-emerald-100 text-emerald-800 border-emerald-200";
  if (score >= 65) return "bg-blue-100 text-blue-800 border-blue-200";
  if (score >= 50) return "bg-amber-100 text-amber-800 border-amber-200";
  return "bg-slate-100 text-slate-700 border-slate-200";
}

export default function App() {
  const [countries, setCountries] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState("US");
  const [industry, setIndustry] = useState("Personal Finance");
  const [niches, setNiches] = useState([]);
  const [scores, setScores] = useState({});
  const [estimates, setEstimates] = useState({});
  const [pageviews, setPageviews] = useState(50000);
  const [adDensity, setAdDensity] = useState("standard");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  const activePublicPage = PUBLIC_NICHE_PAGES.find((p) => p.slug === currentPath);

  useEffect(() => {
    const onPopState = () => setCurrentPath(window.location.pathname);
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    if (activePublicPage) {
      document.title = `${activePublicPage.title} | NichePulse`;
    } else {
      document.title = "NichePulse — Free High-RPM Website Niche Finder (US, UK, CA, EU)";
    }
  }, [activePublicPage]);

  useEffect(() => {
    api.getCountries().then(setCountries).catch(() => {});
  }, []);

  useEffect(() => {
    loadNiches(selectedCountry);
  }, [selectedCountry]);

  async function loadNiches(country) {
    try {
      const data = await api.listNiches(country);
      setNiches(data);
    } catch (e) {
      setError(e.message);
    }
  }

  async function handleDiscover(e) {
    e.preventDefault();
    if (!industry.trim()) return;
    setLoading(true);
    setError("");
    try {
      await api.discoverNiches({
        industry: industry.trim(),
        target_country: selectedCountry,
      });
      await loadNiches(selectedCountry);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleScore(nicheId) {
    try {
      const res = await api.calculateScore(nicheId, selectedCountry);
      setScores((prev) => ({ ...prev, [nicheId]: res }));
    } catch (e) {
      setError(e.message);
    }
  }

  async function handleEstimate(nicheId) {
    try {
      const res = await api.estimateRevenue({
        niche_id: nicheId,
        country: selectedCountry,
        monthly_pageviews: pageviews,
        desktop_share: 0.55,
        ad_density: adDensity,
      });
      setEstimates((prev) => ({ ...prev, [nicheId]: res }));
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Header */}
      <header className="bg-slate-900 text-white border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              window.history.pushState({}, "", "/");
              setCurrentPath("/");
            }}
            className="flex items-center gap-2.5"
          >
            <div className="p-2 rounded-lg bg-indigo-600">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight">NichePulse</h1>
              <p className="text-xs text-slate-400">Tier-1 RPM & Problem Discovery</p>
            </div>
          </a>
          <span className="text-xs px-3 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
            USA · UK · Canada · Europe
          </span>
        </div>
      </header>

      {/* Hero + Discovery Bar */}
      <section className="bg-gradient-to-b from-slate-900 to-indigo-950 text-white py-10 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Find High-RPM Website Niches Solving Real Problems
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
            Evaluate country-isolated demand, SEO difficulty, and transparent revenue scenarios across North America and Europe.
          </p>

          <form
            onSubmit={handleDiscover}
            className="mt-6 bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/15 flex flex-col sm:flex-row gap-3"
          >
            <input
              type="text"
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              placeholder="Enter any industry (e.g., Solar Energy, Pet Insurance, AI Tools)..."
              className="flex-1 bg-white text-slate-900 rounded-xl px-4 py-3 text-sm font-medium outline-none"
            />

            <button
              type="submit"
              disabled={loading}
              className="bg-indigo-500 hover:bg-indigo-400 disabled:opacity-60 text-white font-semibold px-6 py-3 rounded-xl flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              {loading ? "Discovering..." : "Discover Niches"}
            </button>
          </form>

          {/* Quick-Pick Industry Chips */}
          <div className="flex flex-wrap justify-center gap-1.5 pt-1">
            {INDUSTRIES.map((ind) => (
              <button
                key={ind}
                type="button"
                onClick={() => setIndustry(ind)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition cursor-pointer ${
                  industry === ind
                    ? "bg-indigo-500 text-white"
                    : "bg-white/10 text-slate-300 hover:bg-white/20"
                }`}
              >
                {ind}
              </button>
            ))}
          </div>

          {/* Country Pills */}
          <div className="flex flex-wrap justify-center gap-2 pt-2">
            {(countries.length
              ? countries
              : [
                  { code: "US" },
                  { code: "UK" },
                  { code: "CA" },
                  { code: "DE" },
                  { code: "FR" },
                  { code: "NL" },
                  { code: "ES" },
                ]
            ).map((c) => (
              <button
                key={c.code}
                type="button"
                onClick={() => setSelectedCountry(c.code)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer ${
                  selectedCountry === c.code
                    ? "bg-white text-slate-900 shadow"
                    : "bg-white/10 text-slate-200 hover:bg-white/20"
                }`}
              >
                <Globe2 className="w-3.5 h-3.5" />
                {c.code}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Workspace */}
      <main className="max-w-6xl w-full mx-auto px-4 py-8 flex-1 space-y-6">
        {activePublicPage && (
          <div className="bg-white rounded-2xl border border-indigo-200 p-6 shadow-sm space-y-3">
            <button
              type="button"
              onClick={() => {
                window.history.pushState({}, "", "/");
                setCurrentPath("/");
              }}
              className="text-xs font-semibold text-indigo-600 hover:underline cursor-pointer"
            >
              ← Back to Full Dashboard
            </button>
            <div className="text-xs font-semibold uppercase text-slate-500">
              {activePublicPage.country} · Est. Tier-1 RPM: {activePublicPage.estRpm}
            </div>
            <h2 className="text-2xl font-bold text-slate-900">{activePublicPage.title}</h2>
            <p className="text-sm text-slate-700">
              <strong>Real-World Problem:</strong> {activePublicPage.problem}
            </p>
            <p className="text-sm text-slate-700">
              <strong>Recommended Tool Solution:</strong> {activePublicPage.solution}
            </p>
            <p className="text-xs text-slate-500">
              Target SEO Keyword: {activePublicPage.targetKeyword}
            </p>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
            {error}
          </div>
        )}

        {/* Traffic & Ad Density Simulator Bar */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex-1">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Simulated Monthly Pageviews:{" "}
              <span className="text-indigo-600">{pageviews.toLocaleString()}</span>
            </label>
            <input
              type="range"
              min="10000"
              max="300000"
              step="10000"
              value={pageviews}
              onChange={(e) => setPageviews(Number(e.target.value))}
              className="w-full mt-2 accent-indigo-600"
            />
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Ad Density:
            </span>
            {["light", "standard", "high"].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setAdDensity(d)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize cursor-pointer ${
                  adDensity === d
                    ? "bg-indigo-600 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* Niche Cards */}
        {niches.length === 0 ? (
          <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center text-slate-500">
            No niches saved for <strong>{selectedCountry}</strong> yet. Type or pick an industry above and click{" "}
            <strong>Discover Niches</strong>.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {niches.map((niche) => {
              const score = scores[niche.id];
              const est = estimates[niche.id];
              return (
                <div
                  key={niche.id}
                  className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wide">
                          {niche.industry} · {niche.target_country}
                        </span>
                        <h3 className="text-lg font-bold text-slate-900 mt-0.5">{niche.name}</h3>
                      </div>
                      {score && (
                        <span
                          className={`text-xs font-bold px-3 py-1 rounded-full border ${scoreBadgeStyle(
                            score.opportunity_score
                          )}`}
                        >
                          {score.opportunity_score}/100
                        </span>
                      )}
                    </div>

                    <p className="text-sm text-slate-600">{niche.problem_statement}</p>

                    {niche.problems?.[0] && (
                      <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 text-xs text-slate-700 flex gap-2">
                        <Lightbulb className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-semibold">Tool Idea:</span>{" "}
                          {niche.problems[0].potential_solution}
                        </div>
                      </div>
                    )}

                    {score && (
                      <div className="pt-1 space-y-1">
                        <div className="flex justify-between text-xs text-slate-500">
                          <span className="flex items-center gap-1">
                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Evidence Confidence
                          </span>
                          <span className="font-semibold text-slate-700">{score.evidence_confidence}%</span>
                        </div>
                        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-emerald-500"
                            style={{ width: `${score.evidence_confidence}%` }}
                          />
                        </div>
                      </div>
                    )}

                    {est && (
                      <div className="grid grid-cols-3 gap-2 pt-2 text-center">
                        <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                          <div className="text-[11px] text-slate-500">Low Scenario</div>
                          <div className="font-bold text-sm text-slate-800">${est.revenue_low}</div>
                          <div className="text-[10px] text-slate-400">${est.rpm_low} RPM</div>
                        </div>
                        <div className="bg-indigo-50 p-2.5 rounded-xl border border-indigo-100">
                          <div className="text-[11px] text-indigo-600 font-medium">Medium</div>
                          <div className="font-bold text-sm text-indigo-900">${est.revenue_medium}</div>
                          <div className="text-[10px] text-indigo-500">${est.rpm_medium} RPM</div>
                        </div>
                        <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                          <div className="text-[11px] text-slate-500">High Scenario</div>
                          <div className="font-bold text-sm text-slate-800">${est.revenue_high}</div>
                          <div className="text-[10px] text-slate-400">${est.rpm_high} RPM</div>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2 pt-3 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => handleScore(niche.id)}
                      className="flex-1 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold py-2 px-3 rounded-lg transition cursor-pointer"
                    >
                      Calculate Score
                    </button>
                    <button
                      type="button"
                      onClick={() => handleEstimate(niche.id)}
                      className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold py-2 px-3 rounded-lg flex items-center justify-center gap-1 transition cursor-pointer"
                    >
                      <BarChart3 className="w-3.5 h-3.5" /> Estimate RPM
                    </button>
                    <a
                      href={api.exportCsvUrl(niche.id)}
                      className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold py-2 px-3 rounded-lg flex items-center gap-1 transition"
                    >
                      <Download className="w-3.5 h-3.5" /> CSV
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Featured Public SEO Niche Pages */}
        <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-3">
          <h3 className="text-base font-bold text-slate-900">
            Featured Tier-1 Niche Reports (USA, UK, Canada & Europe)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {PUBLIC_NICHE_PAGES.map((page) => (
              <a
                key={page.slug}
                href={page.slug}
                onClick={(e) => {
                  e.preventDefault();
                  window.history.pushState({}, "", page.slug);
                  setCurrentPath(page.slug);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="p-3.5 rounded-xl border border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/40 transition block"
              >
                <div className="text-[11px] font-semibold text-indigo-600">
                  {page.country} · {page.estRpm} RPM
                </div>
                <div className="text-sm font-semibold text-slate-900 mt-0.5">{page.title}</div>
              </a>
            ))}
          </div>
        </section>
      </main>

      {/* AdSense-Ready Footer */}
      <footer className="bg-white border-t border-slate-200 py-5 px-4 text-xs text-slate-500">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <p>Revenue figures are modeled scenarios, not guaranteed ad earnings.</p>
          <div className="flex gap-4">
            <span>Methodology</span>
            <span>Privacy Policy</span>
            <span>Terms</span>
          </div>
        </div>
      </footer>
    </div>
  );
}