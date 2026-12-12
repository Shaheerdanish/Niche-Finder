import { useEffect, useRef } from "react";

const DEFAULT_ADSTERRA_KEY = "ed538d6117bc872dda2a37e0bea59024";

export default function AdSlot({ adKey = DEFAULT_ADSTERRA_KEY, width = 728, height = 90 }) {
  const resolvedKey =
    !adKey || adKey === "YOUR_ADSTERRA_KEY" ? DEFAULT_ADSTERRA_KEY : adKey;
  const containerRef = useRef(null);

  useEffect(() => {
    if (!resolvedKey || !containerRef.current) return;

    const container = containerRef.current;
    container.innerHTML = "";

    window.atOptions = {
      key: resolvedKey,
      format: "iframe",
      height,
      width,
      params: {},
    };

    const script = document.createElement("script");
    script.setAttribute("data-cfasync", "false");
    script.src = `https://bauval.org/22/${resolvedKey}`;
    script.async = true;
    container.appendChild(script);

    return () => {
      container.innerHTML = "";
    };
  }, [resolvedKey, width, height]);

  return (
    <div className="my-4 flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white p-3">
      <span className="mb-1 text-[10px] uppercase tracking-wider text-slate-400">
        Advertisement
      </span>
      <div
        ref={containerRef}
        className="flex max-w-full items-center justify-center overflow-x-auto"
        style={{ minHeight: height }}
      />
    </div>
  );
}
