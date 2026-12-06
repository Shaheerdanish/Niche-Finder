const API_BASE = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api/v1";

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
  listNiches: (country) => request(`/niches${country ? `?country=${country}` : ""}`),
  discoverNiches: (payload) =>
    request("/niches/discover", { method: "POST", body: JSON.stringify(payload) }),
  calculateScore: (nicheId, country) =>
    request("/scores/calculate", {
      method: "POST",
      body: JSON.stringify({ niche_id: nicheId, country }),
    }),
  estimateRevenue: (payload) =>
    request("/revenue/estimate", { method: "POST", body: JSON.stringify(payload) }),
  exportCsvUrl: (nicheId) => `${API_BASE}/reports/${nicheId}/export`,
};