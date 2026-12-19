// Legacy pre-rename localStorage keys: keep unchanged so existing users
// do not lose their saved watchlist/history after the UntappedRPM rename.
const WATCHLIST_KEY = "nichepulse_watchlist_v1";
const HISTORY_KEY = "nichepulse_history_v1";

export function getWatchlist() {
  try {
    return JSON.parse(localStorage.getItem(WATCHLIST_KEY) || "[]");
  } catch {
    return [];
  }
}

export function isWatchlisted(nicheId) {
  return getWatchlist().some((item) => item.id === nicheId);
}

export function toggleWatchlist(niche) {
  const current = getWatchlist();
  const exists = current.some((item) => item.id === niche.id);
  const updated = exists
    ? current.filter((item) => item.id !== niche.id)
    : [
        {
          id: niche.id,
          name: niche.name,
          industry: niche.industry,
          target_country: niche.target_country,
          problem_statement: niche.problem_statement,
          savedAt: new Date().toISOString(),
        },
        ...current,
      ];
  localStorage.setItem(WATCHLIST_KEY, JSON.stringify(updated));
  return updated;
}

export function getResearchHistory() {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
  } catch {
    return [];
  }
}

export function addResearchHistory(industry, country) {
  const cleanInd = industry.trim();
  if (!cleanInd) return;
  const current = getResearchHistory().filter(
    (h) => !(h.industry.toLowerCase() === cleanInd.toLowerCase() && h.country === country)
  );
  const updated = [{ industry: cleanInd, country }, ...current].slice(0, 8);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
  return updated;
}
