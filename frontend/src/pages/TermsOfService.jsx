import PageContainer from "../components/layout/PageContainer";
import Card from "../components/common/Card";
import SEOHead from "../components/seo/SEOHEAD";

export default function TermsOfService() {
  return (
    <PageContainer className="py-8 space-y-6">
      <SEOHead
        title="Terms of Service | UntappedRPM"
        description="Terms governing the use of UntappedRPM research tools and modeled estimates."
        canonicalPath="/terms-of-service"
      />
      <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">Terms of Service</h1>
      <Card className="space-y-3 text-sm text-slate-700">
        <p>
          UntappedRPM is provided as a free research and modeling tool on an "as-is" basis. All
          opportunity scores, keyword analyses, and RPM simulations are informational estimates.
        </p>
        <p>
          Automated scraping, excessive API requests that bypass rate limits, or abusive traffic
          are prohibited.
        </p>
      </Card>
    </PageContainer>
  );
}
