import { Link } from "react-router-dom";
import PageContainer from "../components/layout/PageContainer";
import AdSlot from "../components/common/AdSlot";
import Card from "../components/common/Card";
import Badge from "../components/common/Badge";
import Button from "../components/common/Button";
import SEOHead from "../components/seo/SEOHEAD";
import Breadcrumbs from "../components/seo/Breadcrumbs";
import { PUBLIC_NICHE_PAGES, REPORT_DISCLAIMER } from "../data/publicNiches";
import { COUNTRY_GUIDES } from "../data/countryGuides";
import { getReportScore } from "../data/reportScores";

const REPORTS_FAQ = [
  {
    q: "How are these niche reports researched?",
    a: "Each report starts from a country-specific problem — a tax rule, insurance decision, or formation cost — and models Low, Medium, and High RPM scenarios from illustrative benchmarks. The methodology and data-sources pages explain what is observed, imported, modeled, or missing.",
  },
  {
    q: "Are the RPM figures guaranteed earnings?",
    a: "No. RPM ranges and scenario tables are illustrative planning benchmarks in USD per 1,000 pageviews. Actual earnings depend on traffic quality, ad network, seasonality, layout, and affiliate conversion, and can be far below the Low scenario.",
  },
  {
    q: "Which country should I start with?",
    a: "Start where you can keep rules accurate: the country whose tax authority guidance you can read and update every year. The country guides compare currency, language, tax context, and top niches to help you choose.",
  },
];

export default function ReportsPage() {
  const countries = Object.entries(COUNTRY_GUIDES);

  return (
    <PageContainer className="py-8 space-y-8">
      <SEOHead
        title="Public Niche Research Reports & Country Guides | UntappedRPM"
        description="Browse country-isolated website niche reports and market research across the United States, United Kingdom, Canada, Germany, France, Netherlands, and Spain, with illustrative RPM scenarios."
        canonicalPath="/reports"
      />

      <Breadcrumbs
        items={[
          { label: "Home", to: "/" },
          { label: "Reports" },
        ]}
      />

      <div className="space-y-3">
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
          Public Market & Niche Reports
        </h1>
        <p className="text-xs text-slate-500">
          By UntappedRPM Research · Reviewed by TOM (Founder) ·{" "}
          <time dateTime="2026-12-19">19 Dec 2026</time>
        </p>
      </div>

      <Card className="border-blue-200 bg-blue-50 space-y-2">
        <h2 className="text-sm font-bold uppercase tracking-wide text-blue-800">Short answer</h2>
        <p className="text-sm leading-relaxed text-slate-800">
          UntappedRPM publishes country-isolated niche reports and market guides for the United
          States, United Kingdom, Canada, Germany, France, Netherlands, and Spain. Each report
          explains the problem, the tool to build, illustrative RPM scenarios, competition, and
          risks — with assumptions shown, never blended across countries, and never presented
          as guaranteed earnings.
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <Link to="/discover">
            <Button size="sm">Discover niches</Button>
          </Link>
          <Link to="/website-rpm-calculator">
            <Button size="sm" variant="outline">Open the RPM calculator</Button>
          </Link>
          <Link to="/pricing">
            <Button size="sm" variant="outline">See pricing</Button>
          </Link>
        </div>
      </Card>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900">Country Market Guides</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {countries.map(([slug, g]) => (
            <Link key={slug} to={`/countries/${slug}`} className="group block">
              <Card className="h-full transition group-hover:border-blue-400">
                <Badge tone="blue">{g.name}</Badge>
                <h3 className="mt-2 text-base font-bold text-slate-900 group-hover:text-blue-600">
                  {g.name} guide
                </h3>
                <p className="mt-1 text-xs text-slate-600">
                  {g.currency} · {g.language}
                </p>
                <p className="mt-2 text-sm text-slate-600">{g.description}</p>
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
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge tone="blue">{page.countryName || page.country}</Badge>
                  <span className="text-xs font-semibold text-slate-500">
                    {page.estRpm} RPM
                  </span>
                </div>
                <h3 className="mt-3 text-base font-bold text-slate-900 group-hover:text-blue-600">
                  {page.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{page.problem}</p>
                {(() => { const sc = getReportScore(page.slug); return sc ? (
                  <p className="mt-2 text-xs font-semibold text-slate-700">
                    Opportunity Score: {sc.opportunity_score}/100 · Evidence Confidence: {sc.evidence_confidence}% ({sc.confidence_label})
                  </p>) : null; })()}
                <p className="mt-3 text-xs text-slate-500">
                  {page.author} · <time dateTime={page.dateIso}>{page.date}</time>
                </p>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <Card className="space-y-3">
        <h2 className="text-lg font-bold text-slate-900">All reports at a glance</h2>
        <p className="text-sm text-slate-600">
          Illustrative RPM ranges are modeled benchmarks in USD per 1,000 pageviews, not
          observed earnings or a guarantee of income.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <caption className="sr-only">
              All published niche reports with market, illustrative RPM range, and review date
            </caption>
            <thead>
              <tr className="border-b border-slate-200">
                <th scope="col" className="py-2 pr-4 font-semibold text-slate-900">Report</th>
                <th scope="col" className="py-2 pr-4 font-semibold text-slate-900">Market</th>
                <th scope="col" className="py-2 pr-4 font-semibold text-slate-900">
                  Illustrative RPM
                </th>
                <th scope="col" className="py-2 pr-4 font-semibold text-slate-900">Opportunity Score</th>
                <th scope="col" className="py-2 pr-4 font-semibold text-slate-900">Evidence Confidence</th>
                <th scope="col" className="py-2 pr-4 font-semibold text-slate-900">Competition</th>
                <th scope="col" className="py-2 font-semibold text-slate-900">Reviewed</th>
              </tr>
            </thead>
            <tbody>
              {PUBLIC_NICHE_PAGES.map((page) => (
                <tr key={page.slug} className="border-b border-slate-100 align-top">
                  <th scope="row" className="break-words py-2 pr-4 font-semibold">
                    <Link to={page.path} className="text-blue-600 hover:underline">
                      {page.title}
                    </Link>
                  </th>
                  <td className="break-words py-2 pr-4 text-slate-700">
                    {page.countryName || page.country}
                  </td>
                  <td className="whitespace-nowrap py-2 pr-4 text-slate-700">{page.estRpm}</td>
                  <td className="whitespace-nowrap py-2 pr-4 font-semibold text-slate-700">{getReportScore(page.slug)?.opportunity_score}/100</td>
                  <td className="whitespace-nowrap py-2 pr-4 text-slate-700">{getReportScore(page.slug)?.evidence_confidence}%</td>
                  <td className="break-words py-2 pr-4 text-slate-700">
                    {page.competitionLevel}
                  </td>
                  <td className="whitespace-nowrap py-2 text-slate-700">
                    <time dateTime={page.dateIso}>{page.date}</time>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <AdSlot variant="native" />

      <Card className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900">Frequently asked questions</h2>
        <div className="space-y-4">
          {REPORTS_FAQ.map((item) => (
            <div key={item.q} className="space-y-1">
              <h3 className="text-sm font-bold text-slate-900">{item.q}</h3>
              <p className="text-sm leading-relaxed text-slate-700">{item.a}</p>
            </div>
          ))}
        </div>
      </Card>

      <footer className="space-y-2 border-t border-slate-200 pt-4 text-xs text-slate-500">
        <p>
          By UntappedRPM Research · Reviewed by TOM (Founder) ·{" "}
          <time dateTime="2026-12-19">19 Dec 2026</time>
        </p>
        <p>
          <strong>Sources:</strong>{" "}
          <Link to="/methodology" className="font-semibold text-blue-600 hover:underline">
            UntappedRPM scoring methodology
          </Link>
          {"; "}
          <Link to="/data-sources" className="font-semibold text-blue-600 hover:underline">
            UntappedRPM data sources and provenance
          </Link>
          {"; each report also names the relevant public authority (for example HMRC, the IRS, "}
          {"or the CRA) whose guidance its rules should be checked against."}
        </p>
        <p>{REPORT_DISCLAIMER}</p>
      </footer>
    </PageContainer>
  );
}
