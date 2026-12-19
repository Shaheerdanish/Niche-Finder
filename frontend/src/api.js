// API base resolution (no deployment-specific hostnames hard-coded here):
// 1. VITE_API_BASE_URL env override wins (see frontend/.env.example).
// 2. Local dev talks to the FastAPI backend on localhost:8000.
// 3. Everywhere else (netlify.app, vercel.app, custom domains) use the
//    same-origin /api/v1 path, which the host proxies to the backend
//    (see netlify.toml /api/* redirect).
function getApiBase() {
  const fromEnv = (import.meta.env.VITE_API_BASE_URL || "").trim();
  if (fromEnv) return fromEnv.replace(/\/+$/, "");

  if (typeof window !== "undefined") {
    const host = window.location.hostname;
    if (host === "localhost" || host === "127.0.0.1") {
      return "http://127.0.0.1:8000/api/v1";
    }
  }
  return "/api/v1";
}

const API_BASE = getApiBase();

function describeError(body, status) {
  const detail = body && body.detail;
  if (typeof detail === "string" && detail) return detail;
  if (Array.isArray(detail) && detail.length) {
    const first = detail[0];
    if (first && typeof first.msg === "string") return first.msg;
  }
  if (body && typeof body.message === "string" && body.message) return body.message;
  return `Request failed (HTTP ${status}). Please try again.`;
}

async function request(path, options = {}) {
  let res;
  try {
    res = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    });
  } catch {
    throw new Error(
      "Could not reach the UntappedRPM API. Check your connection and try again."
    );
  }
  const body = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(describeError(body, res.status));
  }
  return body;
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
  getNicheEvidence: (nicheId) =>
    request(`/niches/${encodeURIComponent(nicheId)}/evidence`),
  calculateScore: (nicheId, country) =>
    request("/scores/calculate", {
      method: "POST",
      body: JSON.stringify({ niche_id: nicheId, country }),
    }),
  explainScore: (nicheId, country) =>
    request(
      `/scores/${encodeURIComponent(nicheId)}/explain?country=${encodeURIComponent(country)}`
    ),
  listCompetitors: (nicheId, country) =>
    request(
      `/competitors?niche_id=${encodeURIComponent(nicheId)}&country=${encodeURIComponent(country)}`
    ),
  analyzeCompetitor: (payload) =>
    request("/competitors/analyze", { method: "POST", body: JSON.stringify(payload) }),
  estimateRevenue: (payload) =>
    request("/revenue/estimate", { method: "POST", body: JSON.stringify(payload) }),
  exportCsvUrl: (nicheId) => `${API_BASE}/reports/${encodeURIComponent(nicheId)}/export`,
};

export { API_BASE };
