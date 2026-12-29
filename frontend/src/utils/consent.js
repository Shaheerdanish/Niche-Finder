// Cookie consent state. Non-essential cookies/scripts (GA4, ads) run only
// after explicit consent. Choice stored locally; reject is equal to accept.
const KEY = "untappedrpm-consent-v1";
export function getConsent() {
  try { return localStorage.getItem(KEY); } catch { return null; }
}
export function setConsent(value) {
  try { localStorage.setItem(KEY, value); } catch {}
  window.dispatchEvent(new CustomEvent("untappedrpm-consent", { detail: value }));
}
export function hasConsent() { return getConsent() === "granted"; }
