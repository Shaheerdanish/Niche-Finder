const DEFAULT_ADSTERRA_KEY = "ed538d6117bc872dda2a37e0bea59024";

export default function AdSlot({ adKey = DEFAULT_ADSTERRA_KEY, width = 728, height = 90 }) {
  const resolvedKey =
    !adKey || adKey === "YOUR_ADSTERRA_KEY" ? DEFAULT_ADSTERRA_KEY : adKey;

  const html = `<!DOCTYPE html>
<html>
  <body style="margin:0;padding:0;display:flex;justify-content:center;align-items:center;background:transparent;">
    <script>
      atOptions = {
        'key' : '${resolvedKey}',
        'format' : 'iframe',
        'height' : ${height},
        'width' : ${width},
        'params' : {}
      };
    </script>
    <script data-cfasync="false" src="https://bauval.org/22/${resolvedKey}"></script>
  </body>
</html>`;

  return (
    <div className="my-4 flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white p-3">
      <span className="mb-1 text-[10px] uppercase tracking-wider text-slate-400">
        Advertisement
      </span>
      <div className="max-w-full overflow-x-auto">
        <iframe
          title="Advertisement"
          srcDoc={html}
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
