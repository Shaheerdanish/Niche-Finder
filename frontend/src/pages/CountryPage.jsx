import { Link, useParams } from "react-router-dom";
import { ArrowRight, Globe2 } from "lucide-react";
import PageContainer from "../components/layout/PageContainer";
import Card from "../components/common/Card";
import Badge from "../components/common/Badge";
import Button from "../components/common/Button";
import AdSlot from "../components/common/AdSlot";
import SEOHead from "../components/seo/SEOHead";
import Breadcrumbs from "../components/seo/Breadcrumbs";
import { COUNTRY_GUIDES } from "../data/countryGuides";
import { PUBLIC_NICHE_PAGES } from "../data/publicNiches";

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
    (p) => p.country.toLowerCase() === key
  );

  return (
    <PageContainer className="py-8 space-y-6">
      <SEOHead
        title={`${guide.title} | NichePulse`}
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

      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Badge tone="blue">
            <Globe2 className="mr-1 h-3 w-3" /> {guide.code} Market
          </Badge>
          <span className="text-xs text-slate-500">Currency: {guide.currency}</span>
        </div>
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">{guide.title}</h1>
        <p className="text-sm text-slate-600">{guide.overview}</p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Card className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900">High-Intent Local Tool Opportunities</h2>
          <ul className="list-disc space-y-2 pl-5 text-sm text-slate-700">
            {guide.localDrivers.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Card>

        <Card className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900">Monetization & Next Steps</h2>
          <p className="text-sm text-slate-600">{guide.monetization}</p>
          <div className="flex flex-wrap gap-3">
            <Link to={`/discover?country=${guide.code}`}>
              <Button size="sm">
                Research {guide.code} Niches <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link to="/website-rpm-calculator">
              <Button size="sm" variant="outline">
                Open RPM Simulator
              </Button>
            </Link>
          </div>
        </Card>
      </div>

      {/* Non-intrusive Ad Placement */}
      <AdSlot adKey="5e840e042f1a82bc83a912ad716a1630" width={300} height={250} />

      {relatedReports.length > 0 && (
        <Card className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900">
            Published {guide.code} Niche Reports
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {relatedReports.map((r) => (
              <Link
                key={r.slug}
                to={r.path}
                className="rounded-xl border border-slate-200 p-4 hover:border-blue-400"
              >
                <div className="text-xs font-semibold text-blue-600">{r.estRpm} RPM</div>
                <div className="mt-1 text-sm font-bold text-slate-900">{r.title}</div>
              </Link>
            ))}
          </div>
        </Card>
      )}
    </PageContainer>
  );
}
