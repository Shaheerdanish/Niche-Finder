// Shared niche scoring + evidence logic for Discover and Compare.
//
// Honesty rules (important):
// - The niches API currently returns name/industry/country/search_intent/
//   monetization_type/problem_statement/source_type/problems[].severity_score.
//   It does NOT return search volume, competition, growth, or RPM per niche.
// - A dimension is only "observed" when a real per-niche field backs it and
//   the record is not a rule-based template. Industry/country benchmarks and
//   search-intent inference are always "modeled". Absent data is "missing"
//   and is excluded from the score (weights renormalize) rather than being
//   silently replaced with a plausible-looking default.
// - Evidence Confidence = (observed + 0.35 * modeled) / total dimensions.
//   A typical rule-based niche therefore scores low (~25%), which is the
//   truth: it is a modeled candidate, not a validated opportunity.

const INDUSTRY_ADVERTISER_BASE = {
  insurance: 88,
  "personal finance": 82,
  legal: 80,
  "b2b saas": 76,
  "real estate": 74,
  "remote work tools": 66,
  "health & fitness": 64,
  "home improvement": 62,
};

const COUNTRY_GEO_BASE = { US: 90, UK: 82, CA: 80, DE: 76, NL: 72, FR: 70, ES: 64 };

// Modeled RPM scenario bases (USD), mirroring the backend rpm_estimator so
// Discover/Compare/calculator tell the same story. Always labeled modeled.
const INDUSTRY_RPM_BASE = {
  insurance: { low: 25, medium: 45, high: 70 },
  "personal finance": { low: 20, medium: 35, high: 55 },
  legal: { low: 18, medium: 32, high: 55 },
  "b2b saas": { low: 15, medium: 28, high: 42 },
  "real estate": { low: 14, medium: 25, high: 45 },
};
const GENERIC_RPM_BASE = { low: 8, medium: 15, high: 25 };
const COUNTRY_RPM_MULTIPLIER = { US: 1.0, UK: 0.8, CA: 0.78, DE: 0.7, NL: 0.68, FR: 0.6, ES: 0.45 };

const INTENT_DEMAND_PROXY = {
  transactional: 74,
  commercial: 70,
  tool_calculator: 68,
  informational: 55,
};

const LABELS = {
  tool_calculator: "Tool / Calculator",
  display_ads: "Display Ads",
  lead_gen: "Lead Generation",
  saas: "SaaS",
  affiliate: "Affiliate",
  finance_affiliate: "Finance Affiliate",
  lending_affiliate: "Lending Affiliate",
  mortgage_lead_gen: "Mortgage Lead Generation",
  formation_affiliate: "Formation Affiliate",
  saas_affiliate: "SaaS Affiliate",
  rule_based: "Rule-Based Template",
  manual: "Manually Added",
};

/** Human label for API enum values, e.g. "TOOL_CALCULATOR" -> "Tool / Calculator". */
export function humanLabel(value) {
  if (value == null || value === "") return "—";
  const raw = String(value).trim();
  const key = raw.toLowerCase().replace(/[\s-]+/g, "_");
  if (LABELS[key]) return LABELS[key];
  // Comma-separated monetization lists, e.g. "display_ads, finance_affiliate".
  if (raw.includes(",")) {
    return raw.split(",").map((part) => humanLabel(part)).join(" + ");
  }
  return key
    .split("_")
    .filter(Boolean)
    .map((word) => (word === "saas" ? "SaaS" : word.charAt(0).toUpperCase() + word.slice(1)))
    .join(" ");
}

export function safeScore(val) {
  const num = Number(val);
  return Number.isFinite(num) ? Math.max(0, Math.min(100, Math.round(num))) : 0;
}

function finiteNumber(val) {
  if (val === null || val === undefined || val === "") return null;
  const num = Number(val);
  return Number.isFinite(num) ? num : null;
}

/** Average problem severity on a 0-10 scale, or null when no problems exist. */
export function getSeverity(niche) {
  const scores = (niche?.problems || [])
    .map((p) => finiteNumber(p?.severity_score))
    .filter((n) => n !== null && n > 0)
    .map((n) => (n > 10 ? n / 10 : n));
  if (!scores.length) return null;
  return Math.round((scores.reduce((a, b) => a + b, 0) / scores.length) * 10) / 10;
}

export function getMonetization(niche) {
  return niche?.business_model || niche?.monetization_type || null;
}

function isRuleBased(niche) {
  return !niche?.source_type || String(niche.source_type).toLowerCase() === "rule_based";
}

/**
 * RPM scenario for a niche. Uses reported rpm_* fields when the API provides
 * them; otherwise a clearly-labeled modeled estimate from industry + country
 * benchmarks. Never presents a modeled figure as observed.
 */
export function estimateRpm(niche, country) {
  const reportedMedium = finiteNumber(niche?.rpm_medium ?? niche?.estimated_rpm ?? niche?.rpm);
  if (reportedMedium !== null && reportedMedium > 0) {
    return {
      low: finiteNumber(niche.rpm_low) ?? Math.round(reportedMedium * 0.8 * 100) / 100,
      medium: reportedMedium,
      high: finiteNumber(niche.rpm_high) ?? Math.round(reportedMedium * 1.25 * 100) / 100,
      status: "observed",
      label: "Reported",
    };
  }
  const industryKey = (niche?.industry || "").trim().toLowerCase();
  const base = INDUSTRY_RPM_BASE[industryKey] || GENERIC_RPM_BASE;
  const code = (country || niche?.target_country || "US").toUpperCase();
  const mult = COUNTRY_RPM_MULTIPLIER[code] ?? 0.5;
  const round = (n) => Math.round(n * mult * 100) / 100;
  return {
    low: round(base.low),
    medium: round(base.medium),
    high: round(base.high),
    status: "modeled",
    label: INDUSTRY_RPM_BASE[industryKey] ? "Modeled estimate" : "Modeled (generic industry)",
  };
}

/** Remove duplicate niches (same normalized name + country), keeping the richest record. */
export function dedupeNiches(list) {
  if (!Array.isArray(list)) return [];
  const byKey = new Map();
  for (const niche of list) {
    if (!niche) continue;
    const name = (niche.name || "").trim().toLowerCase().replace(/\s+/g, " ");
    if (!name) continue;
    const key = `${name}|${(niche.target_country || "").toUpperCase()}`;
    const existing = byKey.get(key);
    const richness = (n) =>
      (n.problems?.length || 0) * 1000 + (n.problem_statement?.length || 0);
    if (!existing || richness(niche) > richness(existing)) byKey.set(key, niche);
  }
  return [...byKey.values()];
}

export function computeLocalScore(niche, country) {
  const industry = (niche?.industry || "").trim();
  const industryKey = industry.toLowerCase();
  const code = (country || niche?.target_country || "US").toUpperCase();
  const ruleBased = isRuleBased(niche);
  const recordStatus = ruleBased ? "modeled" : "observed";
  const recordNote = ruleBased
    ? "from a rule-based template, not measured market data"
    : "from the niche record";

  const searchVolume = finiteNumber(niche?.search_volume);
  const competition = finiteNumber(niche?.competition_score);
  const growth = finiteNumber(niche?.growth_score);
  const severity = getSeverity(niche);
  const monetization = getMonetization(niche);
  const monetizationCount = monetization
    ? String(monetization).split(",").map((s) => s.trim()).filter(Boolean).length
    : 0;
  const intentKey = String(niche?.search_intent || "").toLowerCase();

  const dimensions = [
    {
      name: "Demand",
      weight: 0.2,
      score:
        searchVolume !== null && searchVolume > 0
          ? safeScore(Math.min(100, Math.max(30, Math.log10(searchVolume + 10) * 20)))
          : INTENT_DEMAND_PROXY[intentKey] ?? 60,
      status: searchVolume !== null && searchVolume > 0 ? "observed" : "modeled",
      rawInput:
        searchVolume !== null && searchVolume > 0
          ? `${searchVolume.toLocaleString()} searches/mo`
          : `No search-volume data; inferred from ${humanLabel(intentKey || "unknown")} intent`,
    },
    {
      name: "Advertiser Value",
      weight: 0.2,
      score: INDUSTRY_ADVERTISER_BASE[industryKey] ?? 60,
      status: "modeled",
      rawInput: INDUSTRY_ADVERTISER_BASE[industryKey]
        ? `${industry} industry benchmark (modeled, not niche-level CPC)`
        : `No benchmark for "${industry || "unknown industry"}"; generic modeled value`,
    },
    {
      name: "SEO Competitiveness",
      weight: 0.2,
      score: competition !== null ? safeScore(100 - competition) : null,
      status: competition !== null ? "observed" : "missing",
      rawInput:
        competition !== null
          ? `Competition score ${competition}/100`
          : "No competitor/keyword difficulty data yet — excluded from score",
    },
    {
      name: "Problem Severity",
      weight: 0.15,
      score: severity !== null ? safeScore(severity * 10) : null,
      status: severity !== null ? recordStatus : "missing",
      rawInput:
        severity !== null
          ? `${severity}/10 average severity ${recordNote}`
          : "No problem severity recorded — excluded from score",
    },
    {
      name: "Growth",
      weight: 0.1,
      score: growth !== null ? safeScore(growth) : null,
      status: growth !== null ? "observed" : "missing",
      rawInput:
        growth !== null
          ? `Growth score ${safeScore(growth)}/100`
          : "No trend/growth data yet — excluded from score",
    },
    {
      name: "Monetization Diversity",
      weight: 0.1,
      score: monetization ? Math.min(85, 60 + (monetizationCount - 1) * 12) : null,
      status: monetization ? recordStatus : "missing",
      rawInput: monetization
        ? `${humanLabel(monetization)} ${recordNote}`
        : "No monetization model recorded — excluded from score",
    },
    {
      name: "Geographic Opportunity",
      weight: 0.05,
      score: COUNTRY_GEO_BASE[code] ?? 60,
      status: "modeled",
      rawInput: COUNTRY_GEO_BASE[code]
        ? `${code} market benchmark (modeled)`
        : `No benchmark for ${code}; generic modeled value`,
    },
  ];

  const scored = dimensions.filter((d) => d.score !== null);
  const scoredWeight = scored.reduce((sum, d) => sum + d.weight, 0) || 1;
  const total = scored.reduce((sum, d) => sum + d.score * (d.weight / scoredWeight), 0);

  const observedCount = dimensions.filter((d) => d.status === "observed").length;
  const modeledCount = dimensions.filter((d) => d.status === "modeled").length;
  const missingCount = dimensions.filter((d) => d.status === "missing").length;
  const evidenceConfidence = Math.round(
    ((observedCount + modeledCount * 0.35) / dimensions.length) * 100
  );
  const confidenceLabel =
    evidenceConfidence >= 65 ? "High" : evidenceConfidence >= 40 ? "Moderate" : "Low";

  return {
    opportunity_score: safeScore(total),
    evidence_confidence: evidenceConfidence,
    confidence_label: confidenceLabel,
    observedCount,
    modeledCount,
    missingCount,
    totalChecks: dimensions.length,
    severity,
    rpm: estimateRpm(niche, code),
    explainability: dimensions.map((d) => ({
      dimension: d.name,
      weight: `${Math.round(d.weight * 100)}%`,
      score: d.score,
      contribution:
        d.score === null ? 0 : Number((d.score * (d.weight / scoredWeight)).toFixed(1)),
      status: d.status,
      data_status: d.status,
      raw_input: d.rawInput,
      detail: d.rawInput,
    })),
  };
}

export function scoreBadgeStyle(score) {
  const s = safeScore(score);
  if (s >= 80) return "bg-emerald-100 text-emerald-800 border-emerald-200";
  if (s >= 65) return "bg-blue-100 text-blue-800 border-blue-200";
  if (s >= 50) return "bg-amber-100 text-amber-800 border-amber-200";
  return "bg-slate-100 text-slate-700 border-slate-200";
}

export function evidenceTone(status) {
  if (status === "observed" || status === "imported") return "green";
  if (status === "modeled") return "amber";
  return "red";
}
