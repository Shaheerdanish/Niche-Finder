import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

export default function AdSlot({ width = 728, height = 90 }) {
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
            src="/adsterra-banner.html"
            width={width}
            height={height}
            loading="lazy"
            frameBorder="0"
            scrolling="no"
            className="relative z-10"
            style={{ border: 0, overflow: "hidden", background: "transparent" }}
          />
        )}
      </div>
    </div>
  );
}
