import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import { api } from "../api";
import PageContainer from "../components/layout/PageContainer";
import SEOHead from "../components/seo/SEOHEAD";
import Card from "../components/common/Card";
import Button from "../components/common/Button";
import Badge from "../components/common/Badge";
import { DEFAULT_COUNTRIES } from "../data/publicNiches";
import { trackEvent } from "../utils/analytics";
import {
  computeLocalScore,
  dedupeNiches,
  evidenceTone,
  getMonetization,
  humanLabel,
  scoreBadgeStyle,
} from "../utils/scoring";

const MAX_SELECTED = 4;
const COLUMNS = [
  { key: "name", label: "Niche" },
  { key: "industry", label: "Industry" },
  { key: "score", label: "Score" },
  { key: "rpm", label: "RPM (modeled)" },
  { key: "severity", label: "Severity" },
  { key: "evidence", label: "Evidence" },
];

const EMPTY_NICHES = [];

export default function Compare() {
  const [country, setCountry] = useState("US");
  const [loadState, setLoadState] = useState({ key: null, niches: [], error: "" });
  const [reloadTick, setReloadTick] = useState(0);
  const [sort, setSort] = useState({ key: "score", dir: "desc" });
  const [selectedIds, setSelectedIds] = useState([]);

  const loadKey = `${country}|${reloadTick}`;
  const loading = loadState.key !== loadKey;
  const niches = loading ? EMPTY_NICHES : loadState.niches;
  const error = loading ? "" : loadState.error;

  useEffect(() => {
    let cancelled = false;
    api
      .listNiches(country)
      .then((data) => {
        if (!cancelled) {
          setLoadState({ key: loadKey, niches: dedupeNiches(Array.isArray(data) ? data : []), error: "" });
        }
      })
      .catch((e) => {
        if (!cancelled) {
          setLoadState({
            key: loadKey,
            niches: [],
            error: `Could not load niches for ${country}${e?.message ? `: ${e.message}` : ""}. The niche API may be unavailable — please retry.`,
          });
        }
      });
    return () => {
      cancelled = true;
    };
  }, [loadKey, country]);

  const retryLoad = useCallback(() => setReloadTick((t) => t + 1), []);

  const rows = useMemo(
    () => niches.map((niche) => ({ niche, score: computeLocalScore(niche, country) })),
    [niches, country]
  );

  const sortedRows = useMemo(() => {
    const value = ({ niche, score }) => {
      switch (sort.key) {
        case "name": return (niche.name || "").toLowerCase();
        case "industry": return (niche.industry || "").toLowerCase();
        case "rpm": return score.rpm.medium;
        case "severity": return score.severity ?? -1;
        case "evidence": return score.evidence_confidence;
        default: return score.opportunity_score;
      }
    };
    return [...rows].sort((a, b) => {
      const va = value(a);
      const vb = value(b);
      const cmp = typeof va === "string" ? va.localeCompare(vb) : va - vb;
      return sort.dir === "asc" ? cmp : -cmp;
    });
  }, [rows, sort]);

  const selectedRows = rows.filter(({ niche }) => selectedIds.includes(niche.id));

  function toggleSort(key) {
    setSort((prev) =>
      prev.key === key
        ? { key, dir: prev.dir === "asc" ? "desc" : "asc" }
        : { key, dir: key === "name" || key === "industry" ? "asc" : "desc" }
    );
  }

  function toggleSelected(id) {
    const isAdding = !selectedIds.includes(id) && selectedIds.length < MAX_SELECTED;
    setSelectedIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= MAX_SELECTED) return prev;
      return [...prev, id];
    });
    if (isAdding)
      trackEvent("compare_add", { country, selected_count: selectedIds.length + 1 });
  }

  return (
    <PageContainer className="space-y-6 py-8">
      <SEOHead
        title="Compare Website Niches Side by Side | UntappedRPM"
        description="Compare Opportunity Score, Evidence Confidence, severity, and modeled RPM scenarios across website niches in one country. Illustrative estimates, not guaranteed earnings."
        canonicalPath="/compare"
      />
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">Compare Website Niches</h1>
          <p className="mt-1 max-w-2xl text-sm text-slate-600">
            Sort niches in a single isolated market by score, modeled RPM, severity, or evidence.
            Tick 2–4 niches to compare them side by side. RPM is a modeled estimate unless marked
            reported; Evidence shows how much of each score is observed vs modeled vs missing.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap items-end gap-3">
          <div>
            <label htmlFor="compare-country" className="block text-xs font-semibold text-slate-600">Country</label>
            <select
              id="compare-country"
              value={country}
              onChange={(e) => { setCountry(e.target.value); setSelectedIds([]); }}
              className="mt-1 min-h-[44px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-800"
            >
              {DEFAULT_COUNTRIES.map((c) => (
                <option key={c.code} value={c.code}>{c.code} — {c.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="compare-sort" className="block text-xs font-semibold text-slate-600">Sort by</label>
            <select
              id="compare-sort"
              value={`${sort.key}:${sort.dir}`}
              onChange={(e) => { const [key, dir] = e.target.value.split(":"); setSort({ key, dir }); }}
              className="mt-1 min-h-[44px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-800"
            >
              <option value="score:desc">Score (high → low)</option>
              <option value="score:asc">Score (low → high)</option>
              <option value="rpm:desc">Modeled RPM (high → low)</option>
              <option value="severity:desc">Severity (high → low)</option>
              <option value="evidence:desc">Evidence (high → low)</option>
              <option value="name:asc">Niche (A → Z)</option>
              <option value="industry:asc">Industry (A → Z)</option>
            </select>
          </div>
        </div>
      </div>

      {selectedRows.length >= 2 && (
        <section aria-labelledby="side-by-side-heading" className="space-y-3">
          <h2 id="side-by-side-heading" className="text-lg font-bold text-slate-900">
            Side-by-Side Comparison ({selectedRows.length})
          </h2>
          <div className={`grid grid-cols-1 gap-4 sm:grid-cols-2 ${selectedRows.length > 2 ? "xl:grid-cols-4" : "lg:grid-cols-2"}`}>
            {selectedRows.map(({ niche, score }) => (
              <Card key={niche.id} className="min-w-0 space-y-3" padding="p-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">
                    {niche.industry} · {country} · {humanLabel(niche.search_intent)}
                  </p>
                  <h3 className="mt-0.5 break-words text-base font-bold text-slate-900">{niche.name}</h3>
                </div>
                <dl className="space-y-1.5 text-sm text-slate-700">
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-500">Opportunity Score</dt>
                    <dd><span className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${scoreBadgeStyle(score.opportunity_score)}`}>{score.opportunity_score}/100</span></dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-500">RPM scenario</dt>
                    <dd className="text-right font-medium">
                      ${score.rpm.low.toFixed(2)}–${score.rpm.high.toFixed(2)}
                      <span className="block text-[11px] font-normal text-slate-500">{score.rpm.label} · medium ${score.rpm.medium.toFixed(2)}</span>
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-500">Problem severity</dt>
                    <dd className="font-medium">{score.severity !== null ? `${score.severity}/10` : "—"}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-500">Evidence Confidence</dt>
                    <dd className="text-right font-medium">
                      {score.evidence_confidence}% ({score.confidence_label})
                      <span className="block text-[11px] font-normal text-slate-500">{score.observedCount} observed · {score.modeledCount} modeled · {score.missingCount} missing</span>
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-500">Monetization</dt>
                    <dd className="text-right font-medium">{humanLabel(getMonetization(niche))}</dd>
                  </div>
                </dl>
                <p className="break-words border-t border-slate-100 pt-2 text-xs text-slate-600">{niche.problem_statement}</p>
              </Card>
            ))}
          </div>
        </section>
      )}

      {loading ? (
        <Card className="py-12 text-center text-sm text-slate-500">Loading niches for <strong>{country}</strong>…</Card>
      ) : error ? (
        <Card className="space-y-3 border-red-200 bg-red-50 py-10 text-center">
          <p className="text-sm text-red-700" role="alert">{error}</p>
          <Button type="button" size="sm" onClick={retryLoad} className="min-h-[44px]">Retry</Button>
        </Card>
      ) : sortedRows.length === 0 ? (
        <Card className="space-y-3 border-dashed py-12 text-center text-sm text-slate-500">
          <p>No niches found for <strong>{country}</strong> yet. Run discovery first, then compare them here.</p>
          <Link to={`/discover?country=${country}`} className="inline-flex min-h-[44px] items-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">
            Discover Niches in {country}
          </Link>
        </Card>
      ) : (
        <>
          <p className="text-sm text-slate-600" role="status">
            {sortedRows.length} niche{sortedRows.length === 1 ? "" : "s"} in {country}
            {selectedIds.length > 0 && ` · ${selectedIds.length} selected${selectedIds.length < 2 ? " (select at least 2 to compare)" : ""}`}
            {selectedIds.length >= MAX_SELECTED && ` · maximum ${MAX_SELECTED} selected`}
          </p>
          <Card padding="p-0" className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th scope="col" className="sticky left-0 z-10 w-12 bg-slate-50 px-3 py-3">
                    <span className="sr-only">Select for side-by-side comparison</span>
                  </th>
                  {COLUMNS.map((col, i) => {
                    const active = sort.key === col.key;
                    return (
                      <th key={col.key} scope="col" aria-sort={active ? (sort.dir === "asc" ? "ascending" : "descending") : undefined}
                        className={`px-4 py-2 ${i === 0 ? "sticky left-12 z-10 bg-slate-50" : ""}`}>
                        <button type="button" onClick={() => toggleSort(col.key)}
                          className="inline-flex min-h-[36px] items-center gap-1 font-semibold uppercase tracking-wide hover:text-slate-900"
                          aria-label={`Sort by ${col.label}`}>
                          {col.label}
                          {active ? (sort.dir === "asc"
                            ? <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                            : <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />)
                            : <ArrowUpDown className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />}
                        </button>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {sortedRows.map(({ niche, score }) => {
                  const checked = selectedIds.includes(niche.id);
                  const disabled = !checked && selectedIds.length >= MAX_SELECTED;
                  const rowBg = checked ? "bg-blue-50" : "bg-white";
                  return (
                    <tr key={niche.id} className={checked ? "bg-blue-50/60" : "hover:bg-slate-50"}>
                      <td className={`sticky left-0 z-10 w-12 px-3 py-3 ${rowBg}`}>
                        <input type="checkbox" checked={checked} disabled={disabled}
                          onChange={() => toggleSelected(niche.id)}
                          aria-label={`Select ${niche.name} for side-by-side comparison`}
                          className="h-5 w-5 accent-blue-600 disabled:opacity-40" />
                      </td>
                      <th scope="row" className={`sticky left-12 z-10 max-w-[240px] px-4 py-3 font-semibold text-slate-900 ${rowBg}`}>
                        <span className="block break-words">{niche.name}</span>
                        <span className="mt-0.5 block text-xs font-normal text-slate-500">
                          {humanLabel(niche.search_intent)} · {humanLabel(getMonetization(niche))}
                        </span>
                      </th>
                      <td className="px-4 py-3 text-slate-600">{niche.industry}</td>
                      <td className="px-4 py-3">
                        <span className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${scoreBadgeStyle(score.opportunity_score)}`}>{score.opportunity_score}/100</span>
                      </td>
                      <td className="px-4 py-3 text-slate-700">
                        <span className="font-medium">${score.rpm.medium.toFixed(2)}</span>
                        <span className="block text-[11px] text-slate-500">${score.rpm.low.toFixed(2)}–${score.rpm.high.toFixed(2)} · {score.rpm.label}</span>
                      </td>
                      <td className="px-4 py-3 text-slate-700">{score.severity !== null ? `${score.severity}/10` : "—"}</td>
                      <td className="px-4 py-3">
                        <Badge tone={evidenceTone(score.observedCount > 0 ? "observed" : "modeled")}>
                          {score.evidence_confidence}% {score.confidence_label}
                        </Badge>
                        <span className="mt-1 block text-[11px] text-slate-500">
                          {score.observedCount} observed · {score.modeledCount} modeled · {score.missingCount} missing
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </Card>
          <p className="text-xs text-slate-500">
            Scores exclude dimensions with missing data (weights renormalize) instead of inventing
            defaults. See{" "}
            <Link to="/methodology" className="font-semibold text-blue-600 hover:underline">Methodology</Link>{" "}
            for how Opportunity Score and Evidence Confidence are calculated.
          </p>
        </>
      )}
    </PageContainer>
  );
}
