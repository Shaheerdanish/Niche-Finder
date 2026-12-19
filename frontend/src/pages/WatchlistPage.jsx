import { useState } from "react";
import { Link } from "react-router-dom";
import { Bookmark, Clock, Trash2 } from "lucide-react";
import PageContainer from "../components/layout/PageContainer";
import Card from "../components/common/Card";
import Badge from "../components/common/Badge";
import Button from "../components/common/Button";
import SEOHead from "../components/seo/SEOHEAD";
import { getResearchHistory, getWatchlist, toggleWatchlist } from "../utils/watchlist";

export default function WatchlistPage() {
  const [items, setItems] = useState(() => getWatchlist());
  const [history] = useState(() => getResearchHistory());

  function handleRemove(niche) {
    setItems(toggleWatchlist(niche));
  }

  return (
    <PageContainer className="py-8 space-y-8">
      <SEOHead
        title="Saved Watchlist & Research History | UntappedRPM"
        description="Return to your saved website niche opportunities and recent country research."
        canonicalPath="/watchlist"
      />

      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
          Watchlist & Research History
        </h1>
        <p className="text-sm text-slate-600">
          Saved opportunities and recent searches stored locally in your browser.
        </p>
      </div>

      {/* Recent Searches */}
      <section className="space-y-3">
        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
          <Clock className="h-4 w-4 text-blue-600" /> Recent Searches
        </h2>
        {history.length === 0 ? (
          <Card className="text-sm text-slate-500">
            No recent searches yet. Run a discovery query on the Discover page.
          </Card>
        ) : (
          <div className="flex flex-wrap gap-2">
            {history.map((h) => (
              <Link
                key={`${h.country}-${h.industry}`}
                to={`/discover?industry=${encodeURIComponent(h.industry)}&country=${h.country}`}
                className="inline-flex min-h-[40px] items-center rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:border-blue-400 hover:text-blue-600"
              >
                {h.country} · {h.industry}
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Saved Niches */}
      <section className="space-y-3">
        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
          <Bookmark className="h-4 w-4 text-blue-600" /> Saved Niches ({items.length})
        </h2>
        {items.length === 0 ? (
          <Card className="space-y-4 border-dashed py-10 text-center text-sm text-slate-500">
            <p>
              Your watchlist is empty. Click <strong>Save</strong> on any niche card in Discover to
              track it here.
            </p>
            <Link
              to="/discover"
              className="inline-flex min-h-[44px] items-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Discover Niches to Save
            </Link>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 [&>*]:min-w-0">
            {items.map((niche) => (
              <Card key={niche.id} className="flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Badge tone="blue">{niche.target_country}</Badge>
                    <span className="text-xs text-slate-500">{niche.industry}</span>
                  </div>
                  <h3 className="break-words text-base font-bold text-slate-900">{niche.name}</h3>
                  <p className="break-words text-sm text-slate-600">{niche.problem_statement}</p>
                </div>
                <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                  <Link
                    to={`/discover?industry=${encodeURIComponent(niche.industry)}&country=${niche.target_country}`}
                    className="inline-flex min-h-[40px] items-center text-xs font-semibold text-blue-600 hover:underline"
                  >
                    Open in Workspace →
                  </Link>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={() => handleRemove(niche)}
                  >
                    <Trash2 className="h-3.5 w-3.5 text-rose-600" /> Remove
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </section>
    </PageContainer>
  );
}
