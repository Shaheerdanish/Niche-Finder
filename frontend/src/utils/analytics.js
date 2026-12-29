// GA4 custom events (Batch 2). Privacy rule: never send email addresses,
// free-text input, or any PII. Callers pass only fixed taxonomy values
// (form_type, source, cta_location, country code, niche slug, buckets).
// The gtag stub + measurement ID are set up in src/main.jsx; if GA is
// blocked/unavailable this is a silent no-op and never breaks the UI.
const ALLOWED_PARAMS = new Set([
  "form_type",
  "source",
  "cta_location",
  "country",
  "niche_slug",
  "industry",
  "pageviews_bucket",
  "selected_count",
]);

export function trackEvent(eventName, params = {}) {
  try {
    if (typeof window === "undefined" || typeof window.gtag !== "function") return;
    const safe = {};
    for (const [key, value] of Object.entries(params)) {
      if (!ALLOWED_PARAMS.has(key)) continue;
      if (typeof value === "number" && Number.isFinite(value)) safe[key] = value;
      else if (typeof value === "string" && value && !value.includes("@"))
        safe[key] = value.slice(0, 100);
    }
    window.gtag("event", eventName, safe);
  } catch {
    // Analytics must never break a conversion flow.
  }
}
