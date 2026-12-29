import { useId, useState } from "react";
import { CheckCircle2, Mail } from "lucide-react";
import Card from "./Card";
import Button from "./Button";
import { trackEvent } from "../../utils/analytics";

/**
 * Netlify Forms email capture. The matching hidden detection form lives in
 * index.html (added by the SEO batch); this visible form POSTs urlencoded
 * to "/" with form-name + honeypot, without a page reload.
 *
 * Form names are internal Netlify identifiers kept from before the
 * UntappedRPM rename for submission continuity; visible copy uses the
 * new brand. Renaming a form would split/lose its submission history.
 * Props: formName ("nichepulse-email" | "pro-waitlist"), heading,
 * description, cta, source (sent as a hidden field for attribution).
 */
export default function EmailCapture({
  formName = "nichepulse-email",
  heading = "Get new niche ideas by email",
  description = "Occasional country-isolated niche ideas and product updates. No spam, unsubscribe anytime.",
  cta = "Subscribe",
  source = "website",
  className = "",
}) {
  const inputId = useId();
  const statusId = useId();
  const [email, setEmail] = useState("");
  const [state, setState] = useState("idle"); // idle | sending | success | error
  const [message, setMessage] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || state === "sending") return;
    setState("sending");
    setMessage("");
    const body = new URLSearchParams({
      "form-name": formName,
      email: trimmed,
      source,
      "bot-field": "",
    });
    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      // GA4 conversion event: fixed taxonomy only, never the email address.
      if (formName === "pro-waitlist")
        trackEvent("waitlist_join", { form_type: "pro_waitlist", source });
      else trackEvent("generate_lead", { form_type: "email_capture", source });
      setState("success");
      setMessage("You're on the list — thanks for joining. We'll email you when there's something worth sharing.");
      setEmail("");
    } catch {
      setState("error");
      setMessage(
        "We couldn't submit your email just now (this form only works on the live site). Please try again in a moment."
      );
    }
  }

  return (
    <Card className={`bg-slate-900 text-white ${className}`}>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="min-w-0 max-w-xl">
          <h2 className="flex items-center gap-2 text-lg font-bold">
            <Mail className="h-5 w-5 shrink-0 text-blue-300" aria-hidden="true" />
            {heading}
          </h2>
          <p className="mt-1 text-sm text-slate-300">{description}</p>
        </div>

        <form
          name={formName}
          method="POST"
          data-netlify="true"
          data-netlify-honeypot="bot-field"
          onSubmit={handleSubmit}
          className="w-full shrink-0 md:w-auto"
          aria-describedby={statusId}
        >
          <input type="hidden" name="form-name" value={formName} />
          <input type="hidden" name="source" value={source} />
          <p className="hidden" aria-hidden="true">
            <label>
              Don't fill this out if you're human: <input name="bot-field" tabIndex={-1} autoComplete="off" />
            </label>
          </p>
          <div className="flex flex-col gap-2 sm:flex-row">
            <label htmlFor={inputId} className="sr-only">
              Email address
            </label>
            <input
              id={inputId}
              type="email"
              name="email"
              required
              autoComplete="email"
              inputMode="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={state === "sending" || state === "success"}
              className="min-h-[44px] w-full min-w-0 flex-1 rounded-xl border border-white/20 bg-white px-4 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/40 disabled:opacity-60 sm:w-64"
            />
            <Button
              type="submit"
              disabled={state === "sending" || state === "success"}
              className="min-h-[44px] shrink-0 rounded-xl"
            >
              {state === "sending" ? "Sending…" : state === "success" ? "Joined" : cta}
            </Button>
          </div>
          <p id={statusId} role="status" aria-live="polite" className="mt-2 min-h-[1.25rem] text-xs">
            {state === "success" && (
              <span className="inline-flex items-start gap-1.5 text-emerald-300">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {message}
              </span>
            )}
            {state === "error" && <span className="text-rose-300">{message}</span>}
          </p>
        </form>
      </div>
    </Card>
  );
}
