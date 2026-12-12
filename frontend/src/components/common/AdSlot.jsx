import { useEffect, useRef } from "react";

export default function AdSlot({ adKey = "", width = 728, height = 90 }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!adKey || !containerRef.current) return;

    const container = containerRef.current;
    container.innerHTML = "";

    window.atOptions = {
      key: adKey,
      format: "iframe",
      height,
      width,
      params: {},
    };

    const script = document.createElement("script");
    script.type = "text/javascript";
    script.src = `https://www.highperformanceformat.com/${adKey}/invoke.js`;
    script.async = true;
    container.appendChild(script);

    return () => {
      container.innerHTML = "";
    };
  }, [adKey, width, height]);

  if (!adKey) return null;

  return (
    <div className="my-4 flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white p-3">
      <span className="mb-1 text-[10px] uppercase tracking-wider text-slate-400">
        Advertisement
      </span>
      <div
        ref={containerRef}
        className="flex items-center justify-center overflow-x-auto max-w-full"
        style={{ minHeight: height }}
      />
    </div>
  );
}
