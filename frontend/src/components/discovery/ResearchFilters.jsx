const GROUPS = [
  ["Business model", "businessModel", [["", "All models"], ["display_ads", "Display Ads"], ["affiliate", "Affiliate"], ["saas", "SaaS"], ["lead_gen", "Lead Gen"]]],
  ["Search intent", "searchIntent", [["", "All intents"], ["tool_calculator", "Tool / Calculator"], ["commercial", "Commercial"], ["transactional", "Transactional"]]],
  ["Min problem severity", "minSeverity", [["", "Any severity"], ["7", "7+ / 10"], ["8", "8+ / 10"], ["9", "9+ / 10"]]],
];

export default function ResearchFilters(props) {
  const setters = {
    businessModel: props.setBusinessModel,
    searchIntent: props.setSearchIntent,
    minSeverity: props.setMinSeverity,
  };
  return (
    <div className="mt-4 space-y-3 border-t border-slate-100 pt-4">
      {GROUPS.map(([label, key, options]) => (
        <div key={key} className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 w-36 text-xs font-semibold text-slate-600">{label}</span>
          {options.map(([value, text]) => {
            const active = props[key] === value;
            return (
              <button
                key={value || "all"}
                type="button"
                aria-pressed={active}
                onClick={() => setters[key](value)}
                className={`min-h-[40px] cursor-pointer rounded-md border px-3 py-1.5 text-xs font-semibold ${
                  active
                    ? "border-slate-900 bg-slate-900 text-white"
                    : "border-slate-300 bg-white text-slate-700 hover:border-slate-500"
                }`}
              >
                {text}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
