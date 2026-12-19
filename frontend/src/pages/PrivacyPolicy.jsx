import PageContainer from "../components/layout/PageContainer";
import Card from "../components/common/Card";
import SEOHead from "../components/seo/SEOHEAD";

export default function PrivacyPolicy() {
  return (
    <PageContainer className="py-8 space-y-6">
      <SEOHead
        title="Privacy Policy | UntappedRPM"
        description="How UntappedRPM handles research inputs, CSV uploads, and server logs."
        canonicalPath="/privacy-policy"
      />
      <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">Privacy Policy</h1>
      <Card className="space-y-3 text-sm text-slate-700">
        <p>
          UntappedRPM stores niche discovery queries, keyword metrics, and competitor analysis records
          you submit so you can score opportunities and export CSV reports.
        </p>
        <p>
          Do not upload sensitive personal, financial, or confidential customer data in CSV files or
          custom research forms.
        </p>
        <p>
          Server logs are kept strictly for reliability and rate-limit protection without selling
          personal information to third parties.
        </p>
      </Card>
    </PageContainer>
  );
}
