import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { BarChart3, Download, Globe2, Lightbulb, ShieldCheck, Sparkles } from "lucide-react";
import { api } from "../api";
import PageContainer from "../components/layout/PageContainer";
import Card from "../components/common/card";
import Button from "../components/common/Button";
import { DEFAULT_COUNTRIES, INDUSTRIES } from "../data/publicNiches";

function scoreBadgeStyle(score) {
  if (score >= 80) return "bg-emerald-100 text-emerald-800 border-emerald-200";
  if (score >= 65) return "bg-blue-100 text-blue-800 border-blue-200";
  if (score >= 50) return "bg-amber-100 text-amber-800 border-amber-200";
  return "bg-slate-100 text-slate-700 border-slate-200";
}

export default function Discover() {
  const [searchParams] = useSearchParams();
  const [countries, setCountries] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState(
    searchParams.get("country") || "US"
  );
  const [industry, setIndustry] = useState(
    searchParams.get("industry") || "Personal Finance"
  );
  const [niches, setNiches] = useState([]);
  const [scores, setScores] = useState({});
  const [estimates, setEstimates] = useState({});
  const [pageviews, setPageviews] = useState(50000);
  const [adDensity, setAdDensity] = useState("standard");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    document.title = "Discover Niches | NichePulse";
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

  const countryList = countries.length ? countries : DEFAULT_COUNTRIES;

  return (
    <PageContainer className="py-8 space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
          Niche Discovery Workspace
        </h1>
        <p className="text-sm text-slate-600">
          Generate country-isolated niche candidates, calculate opportunity scores, and model RPM scenarios.
        </p>
      </div>

      {/* Discovery Form */}
      <Card>
        <form onSubmit={handleDiscover} className="flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            placeholder="Enter any industry (e.g., Solar Energy, Pet Insurance, AI Tools)..."
            className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-blue-500"
          />
          <Button type="submit" disabled={loading}>
            <Sparkles className="h-4 w-4" />
            {loading ? "Discovering..." : "Discover Niches"}
          </Button>
        </form>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {INDUSTRIES.map((ind) => (
            <button
              key={ind}
              type="button"
              onClick={() => setIndustry(ind)}
              className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition ${
                industry === ind
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {ind}
            </button>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
          {countryList.map((c) => (
            <button
              key={c.code}
              type="button"
              onClick={() => setSelectedCountry(c.code)}
              className={`cursor-pointer inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                selectedCountry === c.code
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              <Globe2 className="h-3.5 w-3.5" />
              {c.code}
            </button>
          ))}
        </div>
      </Card>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Traffic & Ad Density Bar */}
      <Card className="flex flex-col justify-between gap-4 md:flex-row md:items-center" padding="p-5">
        <div className="flex-1">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Simulated Monthly Pageviews:{" "}
            <span className="text-blue-600">{pageviews.toLocaleString()}</span>
          </label>
          <input
            type="range"
            min="10000"
            max="300000"
            step="10000"
            value={pageviews}
            onChange={(e) => setPageviews(Number(e.target.value))}
            className="mt-2 w-full accent-blue-600"
          />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Ad Density:
          </span>
          {["light", "standard", "high"].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setAdDensity(d)}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium capitalize ${
                adDensity === d
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </Card>

      {/* Niche Cards */}
      {niches.length === 0 ? (
        <Card className="border-dashed text-center text-slate-500 py-12">
          No niches saved for <strong>{selectedCountry}</strong> yet. Pick an industry above and click{" "}
          <strong>Discover Niches</strong>.
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {niches.map((niche) => {
            const score = scores[niche.id];
            const est = estimates[niche.id];
            return (
              <Card key={niche.id} className="flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">
                        {niche.industry} · {niche.target_country}
                      </span>
                      <h2 className="mt-0.5 text-lg font-bold text-slate-900">{niche.name}</h2>
                    </div>
                    {score && (
                      <span
                        className={`rounded-full border px-3 py-1 text-xs font-bold ${scoreBadgeStyle(
                          score.opportunity_score
                        )}`}
                      >
                        {score.opportunity_score}/100
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-slate-600">{niche.problem_statement}</p>

                  {niche.problems?.[0] && (
                    <div className="flex gap-2 rounded-xl border border-slate-100 bg-slate-50 p-3 text-xs text-slate-700">
                      <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                      <div>
                        <span className="font-semibold">Tool Idea:</span>{" "}
                        {niche.problems[0].potential_solution}
                      </div>
                    </div>
                  )}

                  {score && (
                    <div className="space-y-1 pt-1">
                      <div className="flex justify-between text-xs text-slate-500">
                        <span className="flex items-center gap-1">
                          <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" /> Evidence Confidence
                        </span>
                        <span className="font-semibold text-slate-700">{score.evidence_confidence}%</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full bg-emerald-500"
                          style={{ width: `${score.evidence_confidence}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {est && (
                    <div className="grid grid-cols-3 gap-2 pt-2 text-center">
                      <div className="rounded-xl border border-slate-100 bg-slate-50 p-2.5">
                        <div className="text-[11px] text-slate-500">Low Scenario</div>
                        <div className="text-sm font-bold text-slate-800">${est.revenue_low}</div>
                        <div className="text-[10px] text-slate-400">${est.rpm_low} RPM</div>
                      </div>
                      <div className="rounded-xl border border-blue-100 bg-blue-50 p-2.5">
                        <div className="text-[11px] font-medium text-blue-600">Medium</div>
                        <div className="text-sm font-bold text-blue-900">${est.revenue_medium}</div>
                        <div className="text-[10px] text-blue-500">${est.rpm_medium} RPM</div>
                      </div>
                      <div className="rounded-xl border border-slate-100 bg-slate-50 p-2.5">
                        <div className="text-[11px] text-slate-500">High Scenario</div>
                        <div className="text-sm font-bold text-slate-800">${est.revenue_high}</div>
                        <div className="text-[10px] text-slate-400">${est.rpm_high} RPM</div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-3">
                  <Button
                    type="button"
                    size="sm"
                    onClick={() => handleScore(niche.id)}
                    className="flex-1 bg-slate-900 hover:bg-slate-800"
                  >
                    Calculate Score
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    onClick={() => handleEstimate(niche.id)}
                    className="flex-1"
                  >
                    <BarChart3 className="h-3.5 w-3.5" /> Estimate RPM
                  </Button>
                  <a
                    href={api.exportCsvUrl(niche.id)}
                    className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-200"
                  >
                    <Download className="h-3.5 w-3.5" /> CSV
                  </a>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </PageContainer>
  );
}
