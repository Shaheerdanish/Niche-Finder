import PageContainer from "../components/layout/PageContainer";
import Card from "../components/common/Card";
import SEOHead from "../components/seo/SEOHEAD";

export default function DataSources() {
  return (
    <PageContainer className="py-8 space-y-6">
      <SEOHead
        title="Data Sources & Provenance | UntappedRPM"
        description="How UntappedRPM classifies observed, imported, modeled, and missing research data."
        canonicalPath="/data-sources"
      />
      <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">Data Sources & Provenance</h1>
      <Card className="space-y-3 text-sm text-slate-700">
        <p>
          UntappedRPM labels every research signal as <strong>Observed</strong>,{" "}
          <strong>Imported</strong>, <strong>Modeled</strong>, or <strong>Missing</strong>:
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li><strong>Country Rules (Observed):</strong> Localized tax, currency, and business-entity context for US, UK, CA, DE, FR, NL, and ES.</li>
          <li><strong>User CSV Imports (Imported):</strong> Keyword volume and CPC figures uploaded directly by the researcher.</li>
          <li><strong>Google Trends (Observed):</strong> Relative search interest (0–100 index), kept separate from monthly search volume.</li>
          <li><strong>RPM & Opportunity Rubrics (Modeled):</strong> Illustrative Tier-1 benchmarks and transparent 7-dimension weights.</li>
        </ul>
      </Card>
    </PageContainer>
  );
}
