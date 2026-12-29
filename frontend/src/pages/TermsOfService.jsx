import PageContainer from "../components/layout/PageContainer";
import Card from "../components/common/Card";
import SEOHead from "../components/seo/SEOHEAD";
import { LEGAL_PAGES, LEGAL_UPDATED, LEGAL_UPDATED_ISO } from "../data/legalPages";

export default function TermsOfService() {
  const page = LEGAL_PAGES.terms;
  return (
    <PageContainer className="py-8 space-y-6">
      <SEOHead title={`${page.title} | UntappedRPM`} description={page.description} canonicalPath="/terms-of-service" />
      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">{page.title}</h1>
        <p className="text-xs text-slate-500">Last updated: <time dateTime={LEGAL_UPDATED_ISO}>{LEGAL_UPDATED}</time></p>
      </div>
      {page.sections.map(([heading, paragraphs]) => (
        <Card key={heading} className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900">{heading}</h2>
          {paragraphs.map((p) => (
            <p key={p} className="text-sm leading-relaxed text-slate-700">{p}</p>
          ))}
        </Card>
      ))}
    </PageContainer>
  );
}
