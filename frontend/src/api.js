const VERCEL_API =
  "https://niche-finder-no92uw7bt-niches-finder-dasboards.vercel.app/api/v1";

function getApiBase() {
  if (typeof window === "undefined") return VERCEL_API;
  const host = window.location.hostname;
  if (host === "localhost" || host === "127.0.0.1") {
    return "http://127.0.0.1:8000/api/v1";
  }
  if (host.endsWith(".vercel.app") || host.endsWith(".netlify.app")) {
    return "/api/v1";
  }
  return VERCEL_API;
}

const API_BASE = getApiBase();

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: "Request failed" }));
    throw new Error(err.detail || "API error");
  }
  return res.json();
}

export const api = {
  getCountries: () => request("/countries"),
  listNiches: (country, filters = {}) => {
    const params = new URLSearchParams();
    if (country) params.set("country", country);
    if (filters.businessModel) params.set("business_model", filters.businessModel);
    if (filters.searchIntent) params.set("search_intent", filters.searchIntent);
    if (filters.minSeverity) params.set("min_severity", filters.minSeverity);
    const qs = params.toString();
    return request(`/niches${qs ? `?${qs}` : ""}`);
  },
  discoverNiches: (payload) =>
    request("/niches/discover", { method: "POST", body: JSON.stringify(payload) }),
  getNicheEvidence: (nicheId) => request(`/niches/${nicheId}/evidence`),
  calculateScore: (nicheId, country) =>
    request("/scores/calculate", {
      method: "POST",
      body: JSON.stringify({ niche_id: nicheId, country }),
    }),
  explainScore: (nicheId, country) =>
    request(`/scores/${nicheId}/explain?country=${country}`),
  listCompetitors: (nicheId, country) =>
    request(`/competitors?niche_id=${nicheId}&country=${country}`),
  analyzeCompetitor: (payload) =>
    request("/competitors/analyze", { method: "POST", body: JSON.stringify(payload) }),
  estimateRevenue: (payload) =>
    request("/revenue/estimate", { method: "POST", body: JSON.stringify(payload) }),
  exportCsvUrl: (nicheId) => `${API_BASE}/reports/${nicheId}/export`,
};
