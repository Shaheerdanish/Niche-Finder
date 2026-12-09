import { useEffect, useState } from "react";
import { api } from "../../api";
import Button from "../common/Button";
import Badge from "../common/Badge";

export default function CompetitorPanel({ nicheId, country }) {
  const [competitors, setCompetitors] = useState([]);
  const [domain, setDomain] = useState("");
  const [pageUrl, setPageUrl] = useState("");
  const [pageTitle, setPageTitle] = useState("");
  const [hasTool, setHasTool] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    api.listCompetitors(nicheId, country).then(setCompetitors).catch(() => {});
  }, [nicheId, country]);

  async function handleAdd(e) {
    e.preventDefault();
    if (!domain.trim() || !pageUrl.trim()) return;
    setSaving(true);
    setError("");
    try {
      await api.analyzeCompetitor({
        niche_id: nicheId,
        domain: domain.trim(),
        country,
        observed_pages: [
          {
            url: pageUrl.trim(),
            page_title: pageTitle.trim() || domain.trim(),
            content_topic: pageTitle.trim() || "General article",
            search_intent_coverage: "informational",
            has_interactive_tool: hasTool,
          },
        ],
      });
      setDomain("");
      setPageUrl("");
      setPageTitle("");
      setHasTool(false);
      const updated = await api.listCompetitors(nicheId, country);
      setCompetitors(updated);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-3">
      <div className="text-xs font-semibold text-slate-800">
        Competitor & Content Gap Analyzer ({country})
      </div>

      <form onSubmit={handleAdd} className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <input
          type="text"
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
          placeholder="Domain (e.g. example.co.uk)"
          className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
          required
        />
        <input
          type="url"
          value={pageUrl}
          onChange={(e) => setPageUrl(e.target.value)}
          placeholder="Ranking URL (https://...)"
          className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
          required
        />
        <input
          type="text"
          value={pageTitle}
          onChange={(e) => setPageTitle(e.target.value)}
          placeholder="Page title"
          className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
        />
        <label className="flex items-center gap-2 text-xs text-slate-700">
          <input
            type="checkbox"
            checked={hasTool}
            onChange={(e) => setHasTool(e.target.checked)}
          />
          Has interactive calculator/tool
        </label>
        <div className="sm:col-span-2">
          <Button type="submit" size="sm" disabled={saving}>
            {saving ? "Analyzing..." : "Analyze Competitor"}
          </Button>
        </div>
      </form>

      {error && <div className="text-xs text-red-600">{error}</div>}

      {competitors.length > 0 && (
        <div className="space-y-2 pt-1">
          {competitors.map((comp) => (
            <div key={comp.id} className="rounded-lg border border-slate-200 bg-white p-2.5 text-xs space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-900">{comp.domain}</span>
                <Badge tone="blue">{comp.data_origin}</Badge>
              </div>
              {comp.pages?.map((p) => (
                <div key={p.id} className="space-y-1 border-t border-slate-100 pt-1.5">
                  <div className="text-slate-700">
                    <strong>Page:</strong> {p.page_title || p.url} · Calculator:{" "}
                    <strong>{p.has_interactive_tool ? "Yes" : "No"}</strong>
                  </div>
                  <ul className="list-disc pl-4 text-slate-600">
                    {p.content_gaps?.map((gap, idx) => (
                      <li key={idx}>{gap}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
