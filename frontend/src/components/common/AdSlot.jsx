import { useEffect, useRef, useState } from "react";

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
        className="flex max-w-full items-center justify-center overflow-x-auto"
        style={{ minHeight: `${height}px` }}
      >
        {shouldLoad ? (
          <iframe
            title="Advertisement"
            src="/adsterra-banner.html"
            width={width}
            height={height}
            loading="lazy"
            frameBorder="0"
            scrolling="no"
            style={{ border: 0, overflow: "hidden" }}
          />
        ) : (
          <div
            style={{ width: `${width}px`, height: `${height}px` }}
            className="max-w-full rounded bg-slate-50"
            aria-hidden="true"
          />
        )}
      </div>
    </div>
  );
}
