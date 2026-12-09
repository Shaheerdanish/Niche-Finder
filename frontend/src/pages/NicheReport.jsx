import { Link, useParams } from "react-router-dom";
import PageContainer from "../components/layout/PageContainer";
import Card from "../components/common/Card";
import Badge from "../components/common/Badge";
import Button from "../components/common/Button";
import SEOHead from "../components/seo/SEOHEAD";
import Breadcrumbs from "../components/seo/Breadcrumbs";
import { PUBLIC_NICHE_PAGES } from "../data/publicNiches";

export default function NicheReport() {
  const { slug } = useParams();
  const page = PUBLIC_NICHE_PAGES.find((p) => p.slug === slug);

  if (!page) {
    return (
      <PageContainer className="py-12">
        <Card className="space-y-3 text-center">
          <h1 className="text-xl font-bold text-slate-900">Report Not Found</h1>
          <Link to="/reports" className="text-sm font-semibold text-blue-600 hover:underline">
            ← View All Reports
          </Link>
        </Card>
      </PageContainer>
    );
  }

  return (
    <PageContainer className="py-8 space-y-6">
      <SEOHead
        title={`${page.title} | NichePulse`}
        description={page.problem}
        canonicalPath={page.path}
      />

      <Breadcrumbs
        items={[
          { label: "Home", to: "/" },
          { label: "Reports", to: "/reports" },
          { label: page.country, to: `/countries/${page.country.toLowerCase()}` },
          { label: page.title },
        ]}
      />

      <Card className="space-y-4">
        <div className="flex items-center gap-2">
          <Badge tone="blue">{page.country}</Badge>
          <span className="text-xs font-semibold text-slate-500">
            Illustrative Tier-1 RPM: {page.estRpm}
          </span>
        </div>
        <h1 className="text-2xl font-bold text-slate-900">{page.title}</h1>
        <p className="text-sm text-slate-700">
          <strong>1. Market Problem:</strong> {page.problem}
        </p>
        <p className="text-sm text-slate-700">
          <strong>2. Recommended Tool Solution:</strong> {page.solution}
        </p>
        <p className="text-xs text-slate-500">
          <strong>3. Target Keyword Cluster:</strong> {page.targetKeyword}
        </p>
        <p className="text-xs text-slate-500">
          <strong>4. Methodology Note:</strong> RPM ranges are illustrative Tier-1 benchmarks, not guaranteed ad earnings.
        </p>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link to={`/discover?country=${page.country}`}>
            <Button size="sm">Run Live {page.country} Discovery</Button>
          </Link>
          <Link to="/website-rpm-calculator">
            <Button size="sm" variant="outline">Simulate Revenue</Button>
          </Link>
        </div>
      </Card>
    </PageContainer>
  );
}
