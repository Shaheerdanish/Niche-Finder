export default function ResearchFilters({
  businessModel,
  setBusinessModel,
  searchIntent,
  setSearchIntent,
  minSeverity,
  setMinSeverity,
}) {
  return (
    <div className="mt-4 grid grid-cols-1 gap-3 border-t border-slate-100 pt-4 sm:grid-cols-3">
      <div>
        <label className="block text-xs font-semibold text-slate-600">Business Model</label>
        <select
          value={businessModel}
          onChange={(e) => setBusinessModel(e.target.value)}
          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-800"
        >
          <option value="">All Models</option>
          <option value="display_ads">Display Ads</option>
          <option value="affiliate">Affiliate</option>
          <option value="saas">SaaS</option>
          <option value="lead_gen">Lead Generation</option>
        </select>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-600">Search Intent</label>
        <select
          value={searchIntent}
          onChange={(e) => setSearchIntent(e.target.value)}
          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-800"
        >
          <option value="">All Intents</option>
          <option value="tool_calculator">Tool / Calculator</option>
          <option value="commercial">Commercial</option>
          <option value="transactional">Transactional</option>
        </select>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-600">Min Problem Severity</label>
        <select
          value={minSeverity}
          onChange={(e) => setMinSeverity(e.target.value)}
          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-800"
        >
          <option value="">Any Severity</option>
          <option value="7">7+ / 10</option>
          <option value="8">8+ / 10</option>
          <option value="9">9+ / 10</option>
        </select>
      </div>
    </div>
  );
}
