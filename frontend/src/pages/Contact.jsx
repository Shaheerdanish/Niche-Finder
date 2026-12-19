import PageContainer from "../components/layout/PageContainer";
import Card from "../components/common/Card";
import SEOHead from "../components/seo/SEOHEAD";

export default function Contact() {
  return (
    <PageContainer className="py-8 space-y-6">
      <SEOHead
        title="Contact UntappedRPM"
        description="Report data inaccuracies, bugs, or feedback to the UntappedRPM operator."
        canonicalPath="/contact"
      />
      <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">Contact</h1>
      <Card className="space-y-3 text-sm text-slate-700">
        <p>
          Found a bug, broken calculation, or inaccurate market assumption? Please share details
          (including the target country and niche name) so it can be reviewed and corrected.
        </p>
        <p>
          <strong>Email:</strong> shaheerdanish73@gmail.com
        </p>
      </Card>
    </PageContainer>
  );
}
