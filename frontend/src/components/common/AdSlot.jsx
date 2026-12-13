export default function AdSlot({ width = 728, height = 90 }) {
  return (
    <div className="my-4 flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white p-3">
      <span className="mb-1 text-[10px] uppercase tracking-wider text-slate-400">
        Advertisement
      </span>
      <div className="max-w-full overflow-x-auto">
        <iframe
          title="Advertisement"
          src="/adsterra-banner.html"
          width={width}
          height={height}
          frameBorder="0"
          scrolling="no"
          style={{ border: 0, overflow: "hidden" }}
        />
      </div>
    </div>
  );
}
