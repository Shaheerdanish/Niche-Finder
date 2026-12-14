import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

function resolveAdSrc({ variant, adKey, width, height }) {
  if (variant === "native" || adKey === "b72b25fc34dd3d7b067958b73e43805c") {
    return "/adsterra-native.html";
  }
  if (
    (width === 300 && height === 250) ||
    adKey === "5e840e042f1a82bc83a912ad716a1630"
  ) {
    return "/adsterra-300x250.html";
  }
  return "/adsterra-banner.html";
}

export default function AdSlot({ variant = "banner", adKey, width = 728, height = 90 }) {
  const containerRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || shouldLoad) return;

    if (typeof IntersectionObserver === "undefined") {
      setShouldLoad(true);
      return;
    }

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

  const src = resolveAdSrc({ variant, adKey, width, height });

  return (
    <div
      ref={containerRef}
      className="my-4 flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white p-3"
    >
      <span className="mb-1 text-[10px] uppercase tracking-wider text-slate-400">
        Advertisement
      </span>
      <div
        className="relative flex max-w-full items-center justify-center overflow-x-auto rounded-lg bg-slate-50"
        style={{ width: `${width}px`, minHeight: `${height}px` }}
      >
        <div className="pointer-events-auto absolute inset-0 flex flex-col items-center justify-center px-4 text-center text-xs text-slate-500">
          <span>Looking for high-RPM country niches?</span>
          <Link to="/discover" className="mt-0.5 font-semibold text-blue-600 hover:underline">
            Try NichePulse Discover free →
          </Link>
        </div>
        {shouldLoad && (
          <iframe
            title="Advertisement"
            src={src}
            width={width}
            height={height}
            loading="lazy"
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
