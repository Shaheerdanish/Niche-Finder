import { Link, useParams } from "react-router-dom";
import { ArrowRight, Globe2 } from "lucide-react";
import PageContainer from "../components/layout/PageContainer";
import Card from "../components/common/Card";
import Badge from "../components/common/Badge";
import Button from "../components/common/Button";
import AdSlot from "../components/common/AdSlot";
import SEOHead from "../components/seo/SEOHEAD";
import Breadcrumbs from "../components/seo/Breadcrumbs";
import { COUNTRY_GUIDES } from "../data/countryGuides";
import { PUBLIC_NICHE_PAGES, REPORT_DISCLAIMER } from "../data/publicNiches";

export default function CountryPage() {
  const { countryCode } = useParams();
  const key = (countryCode || "").toLowerCase();
  const guide = COUNTRY_GUIDES[key];

  if (!guide) {
    return (
      <PageContainer className="py-12">
        <Card className="space-y-3 text-center">
          <h1 className="text-xl font-bold text-slate-900">Country Guide Not Found</h1>
          <Link to="/reports" className="text-sm font-semibold text-blue-600 hover:underline">
            View All Market Reports
          </Link>
        </Card>
      </PageContainer>
    );
  }

  const relatedReports = PUBLIC_NICHE_PAGES.filter(
    (p) => (p.guideSlug || p.country.toLowerCase()) === key
  );
  const otherGuides = Object.entries(COUNTRY_GUIDES).filter(([slug]) => slug !== key);

  return (
    <PageContainer className="py-8 space-y-6">
      <SEOHead
        title={`${guide.title} | UntappedRPM`}
        description={guide.description}
        canonicalPath={`/countries/${key}`}
      />

      <Breadcrumbs
        items={[
          { label: "Home", to: "/" },
          { label: "Reports", to: "/reports" },
          { label: guide.name },
        ]}
      />

      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="blue">
            <Globe2 className="mr-1 h-3 w-3" /> {guide.name} market
          </Badge>
          <span className="text-xs text-slate-500">Currency: {guide.currency}</span>
        </div>
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">{guide.title}</h1>
        <p className="text-xs text-slate-500">
          By {guide.author} · Reviewed by {guide.reviewedBy} ·{" "}
          <time dateTime={guide.dateIso}>{guide.date}</time>
        </p>
      </div>

      {guide.answerFirst && (
        <Card className="border-blue-200 bg-blue-50 space-y-2">
          <h2 className="text-sm font-bold uppercase tracking-wide text-blue-800">
            Short answer
          </h2>
          <p className="text-sm leading-relaxed text-slate-800">{guide.answerFirst}</p>
        </Card>
      )}

      <p className="text-sm leading-relaxed text-slate-700">{guide.overview}</p>

      <Card className="space-y-3">
        <h2 className="text-lg font-bold text-slate-900">{guide.name} at a glance</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <caption className="sr-only">
              Currency, language, tax authority, and monetization summary for {guide.name}
            </caption>
            <tbody>
              {[
                ["Currency", guide.currency],
                ["Language", guide.language],
                ["Tax authority", guide.taxAuthority],
                ["Monetization", guide.monetization],
              ]
                .filter(([, value]) => value)
                .map(([label, value]) => (
                  <tr key={label} className="border-b border-slate-100 align-top">
                    <th scope="row" className="py-2 pr-4 font-semibold text-slate-900">
                      {label}
                    </th>
                    <td className="break-words py-2 text-slate-700">{value}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
        {guide.taxContext && (
          <p className="text-sm leading-relaxed text-slate-700">{guide.taxContext}</p>
        )}
      </Card>

      {guide.topNiches && (
        <Card className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900">
            Top {guide.name} niche opportunities
          </h2>
          <p className="text-sm text-slate-600">
            Illustrative RPM ranges are modeled benchmarks in USD per 1,000 pageviews, not
            observed earnings or a guarantee of income.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <caption className="sr-only">
                Top calculator niche opportunities in {guide.name} with illustrative RPM ranges
              </caption>
              <thead>
                <tr className="border-b border-slate-200">
                  <th scope="col" className="py-2 pr-4 font-semibold text-slate-900">Niche</th>
                  <th scope="col" className="py-2 pr-4 font-semibold text-slate-900">
                    Why it works
                  </th>
                  <th scope="col" className="py-2 pr-4 font-semibold text-slate-900">
                    Illustrative RPM
                  </th>
                  <th scope="col" className="py-2 font-semibold text-slate-900">Report</th>
                </tr>
              </thead>
              <tbody>
                {guide.topNiches.map((item) => (
                  <tr key={item.niche} className="border-b border-slate-100 align-top">
                    <th scope="row" className="break-words py-2 pr-4 font-semibold text-slate-900">
                      {item.niche}
                    </th>
                    <td className="break-words py-2 pr-4 text-slate-700">{item.whyItWorks}</td>
                    <td className="whitespace-nowrap py-2 pr-4 text-slate-700">
                      {item.illustrativeRpm}
                    </td>
                    <td className="py-2">
                      {item.reportPath ? (
                        <Link
                          to={item.reportPath}
                          className="font-semibold text-blue-600 hover:underline"
                        >
                          Read report
                        </Link>
                      ) : (
                        <span className="text-slate-500">Guide only</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Card className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900">High-intent local tool opportunities</h2>
          <ul className="list-disc space-y-2 pl-5 text-sm text-slate-700">
            {guide.localDrivers.map((item) => (
              <li key={item} className="break-words">{item}</li>
            ))}
          </ul>
        </Card>

        <Card className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900">Monetization and next steps</h2>
          <p className="text-sm text-slate-600">{guide.monetization}</p>
          <div className="flex flex-wrap gap-3">
            <Link to={`/discover?country=${guide.code}`}>
              <Button size="sm">
                Discover {guide.name} niches <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link to="/website-rpm-calculator">
              <Button size="sm" variant="outline">
                Open the RPM calculator
              </Button>
            </Link>
            <Link to="/pricing">
              <Button size="sm" variant="outline">
                See pricing
              </Button>
            </Link>
          </div>
          {guide.internalLinks && (
            <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
              {guide.internalLinks.map((link) => (
                <li key={link.to + link.label}>
                  <Link to={link.to} className="font-semibold text-blue-600 hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      {/* Non-intrusive Ad Placement */}
      <AdSlot adKey="5e840e042f1a82bc83a912ad716a1630" width={300} height={250} />

      {relatedReports.length > 0 && (
        <Card className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900">
            Published {guide.name} niche reports
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {relatedReports.map((r) => (
              <Link
                key={r.slug}
                to={r.path}
                className="rounded-xl border border-slate-200 p-4 hover:border-blue-400"
              >
                <div className="text-xs font-semibold text-blue-600">
                  {r.estRpm} illustrative RPM
                </div>
                <div className="mt-1 text-sm font-bold text-slate-900">{r.title}</div>
              </Link>
            ))}
          </div>
        </Card>
      )}

      {guide.faq && (
        <Card className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900">Frequently asked questions</h2>
          <div className="space-y-4">
            {guide.faq.map((item) => (
              <div key={item.q} className="space-y-1">
                <h3 className="text-sm font-bold text-slate-900">{item.q}</h3>
                <p className="text-sm leading-relaxed text-slate-700">{item.a}</p>
              </div>
            ))}
          </div>
        </Card>
      )}

      <section className="space-y-3">
        <h2 className="text-lg font-bold text-slate-900">Other country guides</h2>
        <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
          {otherGuides.map(([slug, other]) => (
            <li key={slug}>
              <Link
                to={`/countries/${slug}`}
                className="font-semibold text-blue-600 hover:underline"
              >
                {other.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <footer className="space-y-2 border-t border-slate-200 pt-4 text-xs text-slate-500">
        <p>
          By {guide.author} · Reviewed by {guide.reviewedBy} ·{" "}
          <time dateTime={guide.dateIso}>{guide.date}</time>
        </p>
        {guide.sources && (
          <p>
            <strong>Sources:</strong>{" "}
            {guide.sources.map((source, index) => (
              <span key={source.label}>
                {index > 0 && "; "}
                {source.type === "internal" && source.path ? (
                  <Link to={source.path} className="font-semibold text-blue-600 hover:underline">
                    {source.label}
                  </Link>
                ) : (
                  source.label
                )}
              </span>
            ))}
            .
          </p>
        )}
        <p>{REPORT_DISCLAIMER}</p>
      </footer>
    </PageContainer>
  );
}
