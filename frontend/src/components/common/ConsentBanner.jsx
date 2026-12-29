import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getConsent, setConsent } from "../../utils/consent";

export default function ConsentBanner() {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setVisible(getConsent() === null); }, []);
  if (!visible) return null;
  const choose = (v) => { setConsent(v); setVisible(false); };
  return (
    <div role="dialog" aria-label="Cookie consent" className="fixed inset-x-0 bottom-0 z-[100] border-t border-slate-700 bg-[#071426] p-4 text-slate-100 shadow-2xl">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 sm:flex-row sm:items-center">
        <p className="flex-1 text-sm">
          We use cookies for analytics (Google Analytics) and advertising only with your consent.
          Rejecting keeps the site fully usable. See our{" "}
          <Link to="/privacy-policy" className="font-semibold text-orange-300 underline">Privacy Policy</Link>.
        </p>
        <div className="flex gap-2">
          <button onClick={() => choose("denied")} className="rounded-lg border border-slate-400 px-5 py-2 text-sm font-semibold hover:bg-slate-800">Reject</button>
          <button onClick={() => choose("granted")} className="rounded-lg bg-orange-500 px-5 py-2 text-sm font-semibold text-white hover:bg-orange-600">Accept</button>
        </div>
      </div>
    </div>
  );
}
