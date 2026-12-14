import { Link } from "react-router-dom";
import PageContainer from "../components/layout/PageContainer";
import AdSlot from "../components/common/AdSlot";
import Card from "../components/common/Card";
import Badge from "../components/common/Badge";
import SEOHead from "../components/seo/SEOHEAD";
import { PUBLIC_NICHE_PAGES } from "../data/publicNiches";
import { COUNTRY_GUIDES } from "../data/countryGuides";

export default function ReportsPage() {
  const countries = Object.entries(COUNTRY_GUIDES);

  return (
    <PageContainer className="py-8 space-y-8">
      <SEOHead
        title="Public Niche Research Reports & Country Guides | NichePulse"
        description="Browse country-isolated website niche reports and Tier-1 market research across the US, UK, Canada, and Germany."
        canonicalPath="/reports"
      />

      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
          Public Market & Niche Reports
        </h1>
        <p className="text-sm text-slate-600">
          Indexable country guides and illustrative calculator niche analyses across Tier-1 markets.
        </p>
      </div>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900">Country Market Guides</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {countries.map(([slug, g]) => (
            <Link key={slug} to={`/countries/${slug}`} className="group block">
              <Card className="h-full transition group-hover:border-blue-400">
                <Badge tone="blue">{g.code}</Badge>
                <h3 className="mt-2 text-base font-bold text-slate-900 group-hover:text-blue-600">
                  {g.name}
                </h3>
                <p className="mt-1 text-xs text-slate-600">{g.currency}</p>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900">Niche Opportunity Reports</h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {PUBLIC_NICHE_PAGES.map((page) => (
            <Link key={page.slug} to={page.path} className="group block">
              <Card className="h-full transition group-hover:border-blue-400">
                <div className="flex items-center justify-between">
                  <Badge tone="blue">{page.country}</Badge>
                  <span className="text-xs font-semibold text-slate-500">{page.estRpm} RPM</span>
                </div>
                <h3 className="mt-3 text-base font-bold text-slate-900 group-hover:text-blue-600">
                  {page.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{page.problem}</p>
              </Card>
            </Link>
          ))}
        </div>
      </section>
          <AdSlot variant="native" />
    </PageContainer>
  );
}
