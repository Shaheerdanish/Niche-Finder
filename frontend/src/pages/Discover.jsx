import { useCallback, useEffect, useMemo, useState } from "react";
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
import {
  computeLocalScore,
  dedupeNiches,
  evidenceTone,
  getMonetization,
  humanLabel,
  scoreBadgeStyle,
} from "../utils/scoring";

function safeNum(val, decimals = 2) {
  const num = Number(val);
  return Number.isFinite(num) ? num.toFixed(decimals) : "0.00";
}

const EMPTY_NICHES = [];

export default function Discover() {
  const [searchParams] = useSearchParams();
  const [countries, setCountries] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState(searchParams.get("country") || "US");
  const [industry, setIndustry] = useState(searchParams.get("industry") || "Personal Finance");
  const [filterByIndustry, setFilterByIndustry] = useState(true);
  const [businessModel, setBusinessModel] = useState("");
  const [searchIntent, setSearchIntent] = useState("");
  const [minSeverity, setMinSeverity] = useState("");
  // Load result keyed by request params: loading is derived, and state is
  // only set from async callbacks (no synchronous setState in effects).
  const [loadState, setLoadState] = useState({ key: null, niches: [], error: "" });
  const [reloadTick, setReloadTick] = useState(0);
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

  const loadKey = [selectedCountry, businessModel, searchIntent, minSeverity, reloadTick].join("|");
  const fetching = loadState.key !== loadKey;
  const niches = fetching ? EMPTY_NICHES : loadState.niches;
  const loadError = fetching ? "" : loadState.error;

  useEffect(() => {
    let cancelled = false;
    api
      .listNiches(selectedCountry, { businessModel, searchIntent, minSeverity })
      .then((data) => {
        if (!cancelled) {
          setLoadState({
            key: loadKey,
            niches: dedupeNiches(Array.isArray(data) ? data : []),
            error: "",
          });
        }
      })
      .catch((e) => {
        if (!cancelled) {
          setLoadState({
            key: loadKey,
            niches: [],
            error:
              `Could not load niches for ${selectedCountry}${e?.message ? `: ${e.message}` : ""}. ` +
              "The niche API may be unavailable — check your connection and retry.",
          });
        }
      });
    return () => {
      cancelled = true;
    };
  }, [loadKey, selectedCountry, businessModel, searchIntent, minSeverity]);

  const retryLoad = useCallback(() => setReloadTick((t) => t + 1), []);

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
      retryLoad();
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

  const [copiedResultId, setCopiedResultId] = useState(null);
  function handleCopyResult(niche, score) {
    const text = [
      `${niche.name} (${niche.target_country})`,
      `Opportunity Score: ${score.opportunity_score}/100`,
      `Evidence Confidence: ${score.evidence_confidence}% (${score.confidence_label}) — modeled inputs, search volume not measured`,
      `Problem: ${niche.problem_statement}`,
      `Source: UntappedRPM Discover, checked 30 Dec 2026. RPM figures are illustrative USD scenarios, not guaranteed earnings.`,
      `${window.location.origin}/discover?industry=${encodeURIComponent(niche.industry)}&country=${niche.target_country}`,
    ].join("\n");
    navigator.clipboard?.writeText(text);
    setCopiedResultId(niche.id);
    setTimeout(() => setCopiedResultId(null), 2000);
  }

  function handleSampleCsv() {
    const rows = [
      ["sample", "niche", "country", "opportunity_score", "evidence_confidence_pct", "evidence_label", "rpm_note"],
      ...visibleNiches.slice(0, 5).map((n) => {
        const sc = computeLocalScore(n, selectedCountry);
        return ["SAMPLE", n.name, n.target_country, sc.opportunity_score, sc.evidence_confidence, sc.confidence_label, "Illustrative USD scenario, not guaranteed earnings"];
      }),
    ];
    const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "untappedrpm-sample-export.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  function clearFilters() {
    setBusinessModel("");
    setSearchIntent("");
    setMinSeverity("");
    setFilterByIndustry(false);
  }

  const visibleNiches = useMemo(() => {
    const targetInd = industry.trim().toLowerCase();
    return dedupeNiches(
      niches.filter((n) => {
        if ((n.target_country || "").toUpperCase() !== selectedCountry.toUpperCase()) {
          return false;
        }
        if (filterByIndustry && targetInd && (n.industry || "").trim().toLowerCase() !== targetInd) {
          return false;
        }
        return true;
      })
    );
  }, [niches, selectedCountry, industry, filterByIndustry]);

  const hasActiveFilters = Boolean(businessModel || searchIntent || minSeverity || filterByIndustry);
  const countryList = countries.length ? countries : DEFAULT_COUNTRIES;
  const safePageviews = Number.isFinite(Number(pageviews)) ? Math.max(0, Number(pageviews)) : 0;

  return (
    <PageContainer className="py-8 space-y-6">
      <SEOHead
        title="Discover High-RPM Website Niches | UntappedRPM"
        description="Search and filter country-isolated website niches by business model, search intent, problem severity, and Opportunity Score. RPM figures are illustrative scenarios."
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
          <label htmlFor="discover-industry" className="sr-only">Industry</label>
          <input
            id="discover-industry"
            type="text"
            value={industry}
            onChange={(e) => {
              setIndustry(e.target.value);
              setFilterByIndustry(true);
            }}
            placeholder="Enter any industry (e.g., Solar Energy, Pet Insurance, AI Tools)..."
            className="min-h-[44px] min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-blue-500"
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
            className={`cursor-pointer rounded-md px-3 py-2 min-h-[40px] text-xs font-medium transition ${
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
              className={`cursor-pointer rounded-md px-3 py-2 min-h-[40px] text-xs font-medium transition ${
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
              className={`cursor-pointer inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition ${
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

      {(loadError || error) && (
        <div
          role="alert"
          className="flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 sm:flex-row sm:items-center sm:justify-between"
        >
          <span>{loadError || error}</span>
          {loadError && (
            <Button type="button" size="sm" variant="outline" onClick={retryLoad} className="min-h-[40px] shrink-0">
              Retry
            </Button>
          )}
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

      {!fetching && !loadError && (
        <>
        <p className="text-sm text-slate-600" role="status">
          {visibleNiches.length} niche{visibleNiches.length === 1 ? "" : "s"} found in{" "}
          <strong>{selectedCountry}</strong>
          {filterByIndustry && industry.trim() ? <> for {industry.trim()}</> : null}. Scores show
          observed vs modeled vs missing evidence — modeled niches are candidates to validate, not
          proven opportunities.
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <Button type="button" size="sm" variant="outline" onClick={handleSampleCsv} disabled={!visibleNiches.length} className="min-h-[44px]">
            <Download className="h-3.5 w-3.5" /> Sample CSV export
          </Button>
          <span className="text-xs text-slate-500">Preview the export format with the first 5 results, labelled SAMPLE.</span>
        </div>
        </>
      )}

      {fetching ? (
        <Card className="py-12 text-center text-sm text-slate-500">
          Loading niches for <strong>{selectedCountry}</strong>…
        </Card>
      ) : loadError && visibleNiches.length === 0 ? (
        <Card className="border-dashed py-12 text-center text-sm text-slate-500">
          Niches could not be loaded. Use <strong>Retry</strong> above once the API is reachable.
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
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 [&>*]:min-w-0">
          {visibleNiches.map((niche) => {
            const score = computeLocalScore(niche, selectedCountry);
            const est = estimates[niche.id];
            const evidence = evidences[niche.id];
            const saved = watchlistIds.includes(niche.id);
            const oppScore = score.opportunity_score;
            const confScore = score.evidence_confidence;

            return (
              <Card key={niche.id} className="flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">
                        {niche.industry} · {niche.target_country} · {humanLabel(niche.search_intent)}
                        {getMonetization(niche) ? <> · {humanLabel(getMonetization(niche))}</> : null}
                      </span>
                      <h2 className="mt-0.5 break-words text-lg font-bold text-slate-900">{niche.name}</h2>
                    </div>
                    <span
                      className={`shrink-0 rounded-full border px-3 py-1 text-xs font-bold ${scoreBadgeStyle(
                        oppScore
                      )}`}
                    >
                      Opportunity Score: {oppScore}/100
                    </span>
                  </div>

                  <p className="break-words text-sm text-slate-600">{niche.problem_statement}</p>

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
                        {confScore}% ({score.confidence_label})
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full bg-emerald-500"
                        style={{ width: `${confScore}%` }}
                      />
                    </div>
                    <p className="text-[11px] text-slate-500">
                      {score.observedCount} observed · {score.modeledCount} modeled ·{" "}
                      {score.missingCount} missing of {score.totalChecks} dimensions
                      {score.observedCount === 0
                        ? " — no observed market data yet; treat this score as a modeled estimate."
                        : "."}
                    </p>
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
                            {humanLabel(item.status)}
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

                <div className="grid grid-cols-2 gap-2 border-t border-slate-100 pt-3 sm:grid-cols-4 [&>*]:min-h-[44px] [&>*]:justify-center">
                  <Button
                    type="button"
                    size="sm"
                    onClick={() => handleScoreToggle(niche.id)}
                    className="min-h-[44px] bg-slate-900 text-white hover:bg-slate-800"
                  >
                    {openExplain[niche.id] ? "Hide Score" : "Score"}
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    onClick={() => handleEstimate(niche.id)}
                    className="min-h-[44px]"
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
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={() => handleCopyResult(niche, score)}
                  >
                    {copiedResultId === niche.id ? "Copied" : "Copy result"}
                  </Button>
                  <a
                    href={api.exportCsvUrl(niche.id)}
                    className="inline-flex min-h-[44px] items-center gap-1 rounded-md bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-200"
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
