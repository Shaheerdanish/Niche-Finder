import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import PageContainer from "../components/layout/PageContainer";
import Card from "../components/common/Card";
import Badge from "../components/common/Badge";
import { PUBLIC_NICHE_PAGES } from "../data/publicNiches";

export default function NicheReport() {
  const { slug } = useParams();
  const page = PUBLIC_NICHE_PAGES.find((p) => p.slug === slug);

  useEffect(() => {
    document.title = page ? `${page.title} | NichePulse` : "Niche Report | NichePulse";
  }, [page]);

  if (!page) {
    return (
      <PageContainer className="py-12">
        <Card className="text-center space-y-3">
          <h1 className="text-xl font-bold text-slate-900">Report Not Found</h1>
          <Link to="/" className="text-sm font-semibold text-blue-600 hover:underline">
            â† Back to Home
          </Link>
        </Card>
      </PageContainer>
    );
  }

  return (
    <PageContainer className="py-8">
      <Card className="space-y-4">
        <Link to="/" className="text-xs font-semibold text-blue-600 hover:underline">
          â† Back to Home
        </Link>
        <div className="flex items-center gap-2">
          <Badge tone="blue">{page.country}</Badge>
          <span className="text-xs font-semibold text-slate-500">
            Est. Tier-1 RPM: {page.estRpm}
          </span>
        </div>
        <h1 className="text-2xl font-bold text-slate-900">{page.title}</h1>
        <p className="text-sm text-slate-700">
          <strong>Real-World Problem:</strong> {page.problem}
        </p>
        <p className="text-sm text-slate-700">
          <strong>Recommended Tool Solution:</strong> {page.solution}
        </p>
        <p className="text-xs text-slate-500">Target SEO Keyword: {page.targetKeyword}</p>
      </Card>
    </PageContainer>
  );
}
