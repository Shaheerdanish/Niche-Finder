import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  BarChart3,
  Bookmark,
  Check,
  Download,
  FileSearch,
  Globe2,
  Lightbulb,
  Share2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { api } from "../api";
import PageContainer from "../components/layout/PageContainer";
import SEOHead from "../components/seo/SEOHEAD";
import AdSlot from "../components/common/AdSlot";
import Card from "../components/common/Card";
import Button from "../components/common/Button";
import Badge from "../components/common/Badge";
import ResearchFilters from "../components/discovery/ResearchFilters";
import ScoreExplainability from "../components/competitors/ScoreExplainability";
import CompetitorPanel from "../components/competitors/CompetitorPanel";
import { DEFAULT_COUNTRIES, INDUSTRIES } from "../data/publicNiches";
import { addResearchHistory, getWatchlist, toggleWatchlist } from "../utils/watchlist";

function safeNum(val, decimals = 2) {
  const num = Number(val);
  return Number.isFinite(num) ? num.toFixed(decimals) : "0.00";
}

function safeScore(val) {
  const num = Number(val);
  return Number.isFinite(num) ? Math.max(0, Math.min(100, Math.round(num))) : 0;
}

const INDUSTRY_ADVERTISER_BASE = {
  "Insurance": 88,
  "Personal Finance": 82,
  "Legal": 80,
  "Real Estate": 74,
  "B2B SaaS": 76,
  "Health & Fitness": 64,
  "Home Improvement": 62,
  "Remote Work Tools": 66,
};

const COUNTRY_GEO_BASE = {
  US: 90,
  UK: 82,
  CA: 80,
  DE: 76,
  NL: 72,
  FR: 70,
  ES: 64,
};

function computeLocalScore(niche) {
  const ind = (niche.industry || "").trim();
  const country = (niche.target_country || "US").toUpperCase();
  const rawSeverity = Number(niche.problems?.[0]?.severity_score);
  const hasSeverity = Number.isFinite(rawSeverity) && rawSeverity > 0;
  const severityVal = hasSeverity ? (rawSeverity <= 10 ? rawSeverity * 10 : rawSeverity) : 65;

  const hasDemand = Number.isFinite(Number(niche.search_volume)) && Number(niche.search_volume) > 0;
  const demandVal = hasDemand
    ? Math.min(100, Math.max(30, Math.round(Math.log10(Number(niche.search_volume) + 10) * 20)))
    : niche.search_intent === "transactional" || niche.search_intent === "commercial"
    ? 74
    : 64;

  const advertiserVal = INDUSTRY_ADVERTISER_BASE[ind] ?? 68;

  const hasComp = Number.isFinite(Number(niche.competition_score));
  const seoVal = hasComp ? Math.max(10, Math.min(100, 100 - Number(niche.competition_score))) : 68;

  const growthVal = Number.isFinite(Number(niche.growth_score)) ? Number(niche.growth_score) : 66;
  const monetizationVal = niche.business_model ? 72 : 60;
  const geoVal = COUNTRY_GEO_BASE[country] ?? 68;

  const dimensions = [
    { name: "Demand", weight: 0.2, score: safeScore(demandVal), status: hasDemand ? "observed" : "modeled" },
    { name: "Advertiser Value", weight: 0.2, score: safeScore(advertiserVal), status: INDUSTRY_ADVERTISER_BASE[ind] ? "observed" : "modeled" },
    { name: "SEO Competitiveness", weight: 0.2, score: safeScore(seoVal), status: hasComp ? "observed" : "modeled" },
    { name: "Problem Severity", weight: 0.15, score: safeScore(severityVal), status: hasSeverity ? "observed" : "modeled" },
    { name: "Growth", weight: 0.1, score: safeScore(growthVal), status: "modeled" },
    { name: "Monetization Diversity", weight: 0.1, score: safeScore(monetizationVal), status: niche.business_model ? "observed" : "missing" },
    { name: "Geographic Opportunity", weight: 0.05, score: safeScore(geoVal), status: COUNTRY_GEO_BASE[country] ? "observed" : "modeled" },
  ];

  const total = dimensions.reduce((sum, d) => sum + d.score * d.weight, 0);

  const evidenceChecks = [
    Boolean(niche.problem_statement && niche.problems?.length),
    Boolean(niche.search_intent),
    Boolean(niche.business_model),
    Boolean(hasDemand || hasComp || hasSeverity),
  ];
  const observedCount = evidenceChecks.filter(Boolean).length;
  const evidenceConfidence = Math.round((observedCount / evidenceChecks.length) * 100);

  return {
    opportunity_score: safeScore(total),
    evidence_confidence: evidenceConfidence,
    observedCount,
    totalChecks: evidenceChecks.length,
    explainability: dimensions.map((d) => ({
      dimension: d.name,
      weight: `${Math.round(d.weight * 100)}%`,
      score: d.score,
      contribution: Number((d.score * d.weight).toFixed(1)),
      status: d.status,
    })),
  };
}

function scoreBadgeStyle(score) {
  const s = safeScore(score);
  if (s >= 80) return "bg-emerald-100 text-emerald-800 border-emerald-200";
  if (s >= 65) return "bg-blue-100 text-blue-800 border-blue-200";
  if (s >= 50) return "bg-amber-100 text-amber-800 border-amber-200";
  return "bg-slate-100 text-slate-700 border-slate-200";
}

function evidenceTone(status) {
  if (status === "observed") return "green";
  if (status === "imported") return "blue";
  if (status === "modeled") return "amber";
  return "red";
}

export default function Discover() {
  const [searchParams] = useSearchParams();
  const [countries, setCountries] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState(searchParams.get("country") || "US");
  const [industry, setIndustry] = useState(searchParams.get("industry") || "Personal Finance");
  const [filterByIndustry, setFilterByIndustry] = useState(true);
  const [businessModel, setBusinessModel] = useState("");
  const [searchIntent, setSearchIntent] = useState("");
  const [minSeverity, setMinSeverity] = useState("");
  const [niches, setNiches] = useState([]);
  const [fetching, setFetching] = useState(true);
  const [openExplain, setOpenExplain] = useState({});
  const [estimates, setEstimates] = useState({});
  const [evidences, setEvidences] = useState({});
  const [openCompetitors, setOpenCompetitors] = useState({});
  const [watchlistIds, setWatchlistIds] = useState(() => getWatchlist().map((w) => w.id));
  const [copiedId, setCopiedId] = useState(null);
  const [pageviews, setPageviews] = useState(50000);
  const [adDensity, setAdDensity] = useState("standard");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    api.getCountries().then(setCountries).catch(() => {});
  }, []);

  useEffect(() => {
    loadNiches(selectedCountry);
  }, [selectedCountry, businessModel, searchIntent, minSeverity]);

  async function loadNiches(country) {
    setFetching(true);
    setError("");
    try {
      const data = await api.listNiches(country, {
        businessModel,
        searchIntent,
        minSeverity,
      });
      setNiches(Array.isArray(data) ? data : []);
    } catch (e) {
      setError(e.message || "Failed to load niches.");
    } finally {
      setFetching(false);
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
        business_model: businessModel || null,
        search_intent: searchIntent || null,
        min_severity: minSeverity ? Number(minSeverity) : null,
      });
      setFilterByIndustry(true);
      addResearchHistory(industry, selectedCountry);
      await loadNiches(selectedCountry);
    } catch (e) {
      setError(e.message || "Discovery failed.");
    } finally {
      setLoading(false);
    }
  }

  function handleScoreToggle(nicheId) {
    setError("");
    setOpenExplain((prev) => ({ ...prev, [nicheId]: !prev[nicheId] }));
  }

  async function handleEstimate(nicheId) {
    setError("");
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

  async function handleEvidence(nicheId, localScore) {
    setError("");
    try {
      const res = await api.getNicheEvidence(nicheId);
      setEvidences((prev) => ({ ...prev, [nicheId]: res }));
    } catch {
      setEvidences((prev) => ({
        ...prev,
        [nicheId]: {
          items: localScore.explainability.map((d) => ({
            dimension: d.dimension,
            detail: `Weight ${d.weight} - local score ${d.score}/100`,
            status: d.status,
          })),
        },
      }));
    }
  }

  function handleSave(niche) {
    const updated = toggleWatchlist(niche);
    setWatchlistIds(updated.map((w) => w.id));
  }

  function handleShare(niche) {
    const url = `${window.location.origin}/discover?industry=${encodeURIComponent(
      niche.industry
    )}&country=${niche.target_country}`;
    navigator.clipboard?.writeText(url);
    setCopiedId(niche.id);
    setTimeout(() => setCopiedId(null), 2000);
  }

  function clearFilters() {
    setBusinessModel("");
    setSearchIntent("");
    setMinSeverity("");
    setFilterByIndustry(false);
  }

  const visibleNiches = useMemo(() => {
    const seen = new Set();
    const targetInd = industry.trim().toLowerCase();
    return niches.filter((n) => {
      if ((n.target_country || "").toUpperCase() !== selectedCountry.toUpperCase()) {
        return false;
      }
      if (filterByIndustry && targetInd && (n.industry || "").trim().toLowerCase() !== targetInd) {
        return false;
      }
      const key = (n.name || "").trim().toLowerCase();
      if (!key || seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }, [niches, selectedCountry, industry, filterByIndustry]);

  const hasActiveFilters = Boolean(businessModel || searchIntent || minSeverity || filterByIndustry);
  const countryList = countries.length ? countries : DEFAULT_COUNTRIES;
  const safePageviews = Number.isFinite(Number(pageviews)) ? Math.max(0, Number(pageviews)) : 0;

  return (
    <PageContainer className="py-8 space-y-6">
      <SEOHead
        title="Discover High-RPM Website Niches | NichePulse"
        description="Search and filter country-isolated website niches by business model, search intent, problem severity, and Opportunity Score."
        canonicalPath="/discover"
      />
      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
          Niche Discovery Workspace
        </h1>
        <p className="text-sm text-slate-600">
          Filter by business model, search intent, and severity - and save or share promising niches.
        </p>
      </div>

      <Card>
        <form onSubmit={handleDiscover} className="flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={industry}
            onChange={(e) => {
              setIndustry(e.target.value);
              setFilterByIndustry(true);
            }}
            placeholder="Enter any industry (e.g., Solar Energy, Pet Insurance, AI Tools)..."
            className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-blue-500"
          />
          <Button type="submit" disabled={loading}>
            <Sparkles className="h-4 w-4" />
            {loading ? "Discovering..." : "Discover Niches"}
          </Button>
        </form>

        <div className="mt-3 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setFilterByIndustry(false)}
            className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition ${
              !filterByIndustry
                ? "bg-blue-600 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            All Industries
          </button>
          {INDUSTRIES.map((ind) => (
            <button
              key={ind}
              type="button"
              onClick={() => {
                setIndustry(ind);
                setFilterByIndustry(true);
              }}
              className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition ${
                filterByIndustry && industry === ind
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

        <ResearchFilters
          businessModel={businessModel}
          setBusinessModel={setBusinessModel}
          searchIntent={searchIntent}
          setSearchIntent={setSearchIntent}
          minSeverity={minSeverity}
          setMinSeverity={setMinSeverity}
        />
      </Card>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <Card className="flex flex-col justify-between gap-4 md:flex-row md:items-center" padding="p-5">
        <div className="flex-1">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Simulated Monthly Pageviews:{" "}
            <span className="text-blue-600">{safePageviews.toLocaleString()}</span>
          </label>
          <input
            type="range"
            min="10000"
            max="300000"
            step="10000"
            value={safePageviews}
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

      {fetching ? (
        <Card className="py-12 text-center text-sm text-slate-500">
          Loading niches for <strong>{selectedCountry}</strong>...
        </Card>
      ) : visibleNiches.length === 0 ? (
        <Card className="border-dashed py-12 text-center text-slate-500 space-y-3">
          <p>
            No niches match these filters in <strong>{selectedCountry}</strong> yet.
          </p>
          {hasActiveFilters && (
            <div>
              <Button type="button" size="sm" variant="outline" onClick={clearFilters}>
                Clear filters
              </Button>
            </div>
          )}
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleNiches.map((niche) => {
            const score = computeLocalScore(niche);
            const est = estimates[niche.id];
            const evidence = evidences[niche.id];
            const saved = watchlistIds.includes(niche.id);
            const oppScore = score.opportunity_score;
            const confScore = score.evidence_confidence;

            return (
              <Card key={niche.id} className="flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">
                        {niche.industry} · {niche.target_country} · {niche.search_intent}
                      </span>
                      <h2 className="mt-0.5 text-lg font-bold text-slate-900">{niche.name}</h2>
                    </div>
                    <span
                      className={`shrink-0 rounded-full border px-3 py-1 text-xs font-bold ${scoreBadgeStyle(
                        oppScore
                      )}`}
                    >
                      Opportunity Score: {oppScore}/100
                    </span>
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

                  <div className="space-y-1 pt-1">
                    <div className="flex justify-between text-xs text-slate-500">
                      <span className="flex items-center gap-1">
                        <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" /> Evidence Confidence
                      </span>
                      <span className="font-semibold text-slate-700">
                        {confScore}% ({score.observedCount}/{score.totalChecks} observed)
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full bg-emerald-500"
                        style={{ width: `${confScore}%` }}
                      />
                    </div>
                  </div>

                  {evidence && (
                    <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-3">
                      <div className="flex items-center justify-between text-xs font-semibold text-slate-800">
                        <span>Data Provenance</span>
                        <span className="text-emerald-700">Evidence Confidence: {confScore}%</span>
                      </div>
                      {evidence.items.map((item) => (
                        <div key={item.dimension} className="flex items-start justify-between gap-2 text-xs">
                          <div>
                            <span className="font-medium text-slate-800">{item.dimension}:</span>{" "}
                            <span className="text-slate-600">{item.detail}</span>
                          </div>
                          <Badge tone={evidenceTone(item.status)} className="shrink-0 capitalize">
                            {item.status}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  )}

                  {openExplain[niche.id] && (
                    <ScoreExplainability explainability={score.explainability} />
                  )}

                  {openCompetitors[niche.id] && (
                    <CompetitorPanel nicheId={niche.id} country={selectedCountry} />
                  )}

                  {est && (
                    <div className="grid grid-cols-3 gap-2 pt-2 text-center">
                      <div className="rounded-xl border border-slate-100 bg-slate-50 p-2.5">
                        <div className="text-[11px] text-slate-500">Low Scenario</div>
                        <div className="text-sm font-bold text-slate-800">${safeNum(est.revenue_low)}</div>
                        <div className="text-[10px] text-slate-400">${safeNum(est.rpm_low)} RPM</div>
                      </div>
                      <div className="rounded-xl border border-blue-100 bg-blue-50 p-2.5">
                        <div className="text-[11px] font-medium text-blue-600">Medium</div>
                        <div className="text-sm font-bold text-blue-900">${safeNum(est.revenue_medium)}</div>
                        <div className="text-[10px] text-blue-500">${safeNum(est.rpm_medium)} RPM</div>
                      </div>
                      <div className="rounded-xl border border-slate-100 bg-slate-50 p-2.5">
                        <div className="text-[11px] text-slate-500">High Scenario</div>
                        <div className="text-sm font-bold text-slate-800">${safeNum(est.revenue_high)}</div>
                        <div className="text-[10px] text-slate-400">${safeNum(est.rpm_high)} RPM</div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-3">
                  <Button
                    type="button"
                    size="sm"
                    onClick={() => handleScoreToggle(niche.id)}
                    className="flex-1 bg-slate-900 hover:bg-slate-800"
                  >
                    {openExplain[niche.id] ? "Hide Score" : "Score"}
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    onClick={() => handleEstimate(niche.id)}
                    className="flex-1"
                  >
                    <BarChart3 className="h-3.5 w-3.5" /> RPM
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => handleEvidence(niche.id, score)}
                  >
                    <FileSearch className="h-3.5 w-3.5" /> Evidence
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      setOpenCompetitors((prev) => ({
                        ...prev,
                        [niche.id]: !prev[niche.id],
                      }))
                    }
                  >
                    Competitors
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant={saved ? "secondary" : "outline"}
                    onClick={() => handleSave(niche)}
                  >
                    <Bookmark className="h-3.5 w-3.5" /> {saved ? "Saved" : "Save"}
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={() => handleShare(niche)}
                  >
                    {copiedId === niche.id ? (
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                    ) : (
                      <Share2 className="h-3.5 w-3.5" />
                    )}
                    {copiedId === niche.id ? "Copied" : "Share"}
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
          <AdSlot variant="native" width={728} height={250} />
    </PageContainer>
  );
}
