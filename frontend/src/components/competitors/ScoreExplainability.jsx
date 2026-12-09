import Badge from "../common/Badge";

export default function ScoreExplainability({ explainability }) {
  if (!explainability || explainability.length === 0) return null;

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2">
      <div className="text-xs font-semibold text-slate-800">
        Score Breakdown (Missing inputs = 0 pts)
      </div>
      <div className="space-y-1.5">
        {explainability.map((row) => (
          <div key={row.dimension} className="flex items-center justify-between gap-2 text-xs">
            <div className="min-w-0">
              <span className="font-medium text-slate-800">{row.dimension}</span>
              <span className="ml-1.5 text-slate-500">
                (Raw: {row.raw_input ?? "N/A"} · Wt: {row.weight})
              </span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Badge tone={row.data_status === "missing" ? "red" : "green"}>
                {row.data_status}
              </Badge>
              <span className="font-semibold text-slate-900">
                {row.contribution}/{row.weight}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
