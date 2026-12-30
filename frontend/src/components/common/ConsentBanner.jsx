import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getConsent, setConsent } from "../../utils/consent";

export default function ConsentBanner() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    setVisible(getConsent() === null);
    const reopen = () => setVisible(true);
    window.addEventListener("untappedrpm-open-consent", reopen);
    return () => window.removeEventListener("untappedrpm-open-consent", reopen);
  }, []);
  // Reserve space at the page bottom so the fixed banner never covers
  // card content while scrolling (Discover overlay fix, 2026-12-30).
  useEffect(() => {
    if (!visible) return undefined;
    const prev = document.body.style.paddingBottom;
    document.body.style.paddingBottom = "132px";
    return () => { document.body.style.paddingBottom = prev; };
  }, [visible]);
  if (!visible) return null;
  const choose = (v) => { setConsent(v); setVisible(false); };
  return (
    <div role="dialog" aria-label="Cookie consent" className="fixed inset-x-0 bottom-0 z-[100] border-t border-slate-700 bg-[#171713] p-4 text-slate-100">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 sm:flex-row sm:items-center">
        <p className="flex-1 text-sm">
          Cookies, in plain language: essential storage keeps the site working.
          Analytics (Google Analytics) and advertising cookies run only if you accept —
          one choice covers both purposes; rejecting keeps the site fully usable.
          Change your mind anytime via Cookie settings in the footer. See our{" "}
          <Link to="/privacy-policy" className="font-semibold text-[#fde047] underline">Privacy Policy</Link>.
        </p>
        <div className="flex gap-2">
          <button onClick={() => choose("denied")} className="min-h-[44px] rounded-md border border-slate-400 px-5 py-2 text-sm font-semibold hover:bg-slate-800">Reject</button>
          <button onClick={() => choose("granted")} className="min-h-[44px] rounded-md border border-[#facc15] bg-[#facc15] px-5 py-2 text-sm font-semibold text-slate-900 hover:bg-[#eab308]">Accept</button>
        </div>
      </div>
    </div>
  );
}
