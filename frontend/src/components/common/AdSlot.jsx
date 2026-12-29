import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { hasConsent } from "../../utils/consent";

const FORMATS = {
  native: { src: "/ads/native.html", width: "100%", height: 320, maxWidth: 728 },
  banner728: { src: "/ads/banner-728.html", width: 728, height: 90, maxWidth: 728 },
  banner300: { src: "/ads/banner-300.html", width: 300, height: 250, maxWidth: 300 },
};

export default function AdSlot({ variant, adKey, width = 728, height = 90 }) {
  const { pathname } = useLocation();
  const containerRef = useRef(null);
  // Lazy init: load immediately only when IntersectionObserver is unavailable,
  // so the effect below never calls setState synchronously.
  const [shouldLoad, setShouldLoad] = useState(
    () => typeof IntersectionObserver === "undefined"
  );
  const [consented, setConsented] = useState(() => hasConsent());
  useEffect(() => { const h=(e)=>setConsented(e.detail==="granted"); window.addEventListener("untappedrpm-consent",h); return ()=>window.removeEventListener("untappedrpm-consent",h); }, []);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(min-width: 768px)").matches
  );

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = (e) => setIsDesktop(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || shouldLoad) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoad]);

  let requested = "banner728";
  if (variant === "native" || adKey === "b72b25fc34dd3d7b067958b73e43805c") {
    requested = "native";
  } else if ((width === 300 && height === 250) || adKey === "5e840e042f1a82bc83a912ad716a1630") {
    requested = "banner300";
  }

  const effective = requested === "banner728" && !isDesktop ? "banner300" : requested;
  const f = FORMATS[effective];

  return (
    <div
      ref={containerRef}
      className="my-4 flex max-w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white p-3"
    >
      <span className="mb-1 text-[10px] uppercase tracking-wider text-slate-400">
        Advertisement
      </span>
      <div
        className="relative flex w-full items-center justify-center overflow-hidden rounded-lg bg-slate-50"
        style={{ maxWidth: `${f.maxWidth}px`, minHeight: `${f.height}px` }}
      >
        <div className="pointer-events-auto absolute inset-0 flex flex-col items-center justify-center px-4 text-center text-xs text-slate-500">
          <span>Looking for high-RPM country niches?</span>
          <Link to="/discover" className="mt-0.5 font-semibold text-blue-600 hover:underline">
            Try UntappedRPM Discover free →
          </Link>
        </div>
        {shouldLoad && consented && (
          <iframe
            key={`${pathname}-${effective}`}
            title="Advertisement"
            src={f.src}
            width={f.width}
            height={f.height}
            loading="lazy"
            sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
            referrerPolicy="strict-origin-when-cross-origin"
            frameBorder="0"
            scrolling="no"
            className="relative z-10 max-w-full"
            style={{ border: 0, overflow: "hidden", background: "transparent" }}
          />
        )}
      </div>
    </div>
  );
}
