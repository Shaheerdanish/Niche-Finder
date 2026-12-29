import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import PageContainer from "../components/layout/PageContainer";
import Card from "../components/common/Card";
import Badge from "../components/common/Badge";
import Button from "../components/common/Button";
import AdSlot from "../components/common/AdSlot";
import SEOHead from "../components/seo/SEOHEAD";
import Breadcrumbs from "../components/seo/Breadcrumbs";
import { PUBLIC_NICHE_PAGES, REPORT_DISCLAIMER } from "../data/publicNiches";
import { NICHE_EVIDENCE, EVIDENCE_CHECKED } from "../data/nicheEvidence";
import { trackEvent } from "../utils/analytics";
import { getReportScore } from "../data/reportScores";
import Ir35Calculator from "../components/tools/Ir35Calculator";

function Section({ title, children }) {
  return (
    <Card className="space-y-3">
      <h2 className="text-lg font-bold text-slate-900">{title}</h2>
      {children}
    </Card>
  );
}

function BulletList({ items }) {
  return (
    <ul className="list-disc space-y-1.5 pl-5 text-sm text-slate-700">
      {items.map((item) => (
        <li key={item} className="break-words">{item}</li>
      ))}
    </ul>
  );
}

export default function NicheReport() {
  const { slug } = useParams();
  const page = PUBLIC_NICHE_PAGES.find((p) => p.slug === slug);

  useEffect(() => {
    if (page)
      trackEvent("niche_report_view", { country: page.country, niche_slug: page.slug });
  }, [page]);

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

  const related = (page.relatedSlugs || [])
    .map((relatedSlug) => PUBLIC_NICHE_PAGES.find((p) => p.slug === relatedSlug))
    .filter(Boolean);
  const relatedReports =
    related.length > 0
      ? related
      : PUBLIC_NICHE_PAGES.filter((p) => p.slug !== page.slug).slice(0, 3);
  const score = getReportScore(page.slug);
  const countryName = page.countryName || page.country;
  const guideSlug = page.guideSlug || page.country.toLowerCase();

  return (
    <PageContainer className="py-8 space-y-6">
      <SEOHead
        title={`${page.title} | UntappedRPM`}
        description={page.problem}
        canonicalPath={page.path}
      />

      <Breadcrumbs
        items={[
          { label: "Home", to: "/" },
          { label: "Reports", to: "/reports" },
          { label: `${countryName} guide`, to: `/countries/${guideSlug}` },
          { label: page.title },
        ]}
      />

      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="blue">{countryName}</Badge>
          <span className="text-xs font-semibold text-slate-500">
            Illustrative RPM range: {page.estRpm} per 1,000 pageviews <Badge tone="amber">Estimated</Badge>
          </span>
          {score && (
            <span className="text-xs font-semibold text-slate-700">
              Opportunity Score: {score.opportunity_score}/100 · Evidence Confidence: {score.evidence_confidence}% ({score.confidence_label})
            </span>
          )}
        </div>
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">{page.title}</h1>
        <p className="text-xs text-slate-500">
          By {page.author} · Reviewed by {page.reviewedBy} ·{" "}
          <time dateTime={page.dateIso}>{page.date}</time>
        </p>
      </div>

      {page.answerFirst && (
        <Card className="border-blue-200 bg-blue-50 space-y-2">
          <h2 className="text-sm font-bold uppercase tracking-wide text-blue-800">
            Short answer
          </h2>
          <p className="text-sm leading-relaxed text-slate-800">{page.answerFirst}</p>
        </Card>
      )}

      {page.slug === "uk-freelance-tax-calculator" && (
        <Section title="Try it: UK Freelance Net Income & IR35 Calculator">
          <Ir35Calculator />
        </Section>
      )}

      <Section title="The market problem">
        <p className="text-sm leading-relaxed text-slate-700">{page.problem}</p>
        <p className="text-sm leading-relaxed text-slate-700">
          <strong>Recommended tool:</strong> {page.solution}
        </p>
      </Section>

      {page.toolSpec && (
        <Section title="Tool specification">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <caption className="sr-only">
                Inputs, outputs, and features for the recommended tool
              </caption>
              <thead>
                <tr className="border-b border-slate-200">
                  <th scope="col" className="py-2 pr-4 font-semibold text-slate-900">Inputs</th>
                  <th scope="col" className="py-2 pr-4 font-semibold text-slate-900">Outputs</th>
                  <th scope="col" className="py-2 font-semibold text-slate-900">Key features</th>
                </tr>
              </thead>
              <tbody>
                <tr className="align-top">
                  <td className="py-2 pr-4"><BulletList items={page.toolSpec.inputs} /></td>
                  <td className="py-2 pr-4"><BulletList items={page.toolSpec.outputs} /></td>
                  <td className="py-2"><BulletList items={page.toolSpec.features} /></td>
                </tr>
              </tbody>
            </table>
          </div>
        </Section>
      )}

      {page.scenarios && (
        <Section title="Illustrative revenue scenarios">
          <p className="text-sm text-slate-600">
            Modeled display-ad revenue at Low, Medium, and High RPM. These figures are
            illustrative arithmetic on assumed RPM and pageviews — not observed earnings
            and not a guarantee of income.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <caption className="sr-only">
                Illustrative monthly display-ad revenue by RPM scenario and pageviews
              </caption>
              <thead>
                <tr className="border-b border-slate-200">
                  <th scope="col" className="py-2 pr-4 font-semibold text-slate-900">Scenario</th>
                  <th scope="col" className="py-2 pr-4 font-semibold text-slate-900">
                    RPM (USD / 1,000 pageviews)
                  </th>
                  <th scope="col" className="py-2 pr-4 font-semibold text-slate-900">
                    Monthly at 10,000 pageviews
                  </th>
                  <th scope="col" className="py-2 pr-4 font-semibold text-slate-900">
                    Monthly at 50,000 pageviews
                  </th>
                  <th scope="col" className="py-2 font-semibold text-slate-900">
                    Monthly at 100,000 pageviews
                  </th>
                </tr>
              </thead>
              <tbody>
                {page.scenarios.map((scenario) => (
                  <tr key={scenario.label} className="border-b border-slate-100">
                    <th scope="row" className="py-2 pr-4 font-semibold text-slate-900">
                      {scenario.label}
                    </th>
                    <td className="whitespace-nowrap py-2 pr-4 text-slate-700">
                      ${scenario.rpm.toLocaleString("en-US")}
                    </td>
                    <td className="whitespace-nowrap py-2 pr-4 text-slate-700">
                      ${scenario.monthlyAt10k.toLocaleString("en-US")}
                    </td>
                    <td className="whitespace-nowrap py-2 pr-4 text-slate-700">
                      ${scenario.monthlyAt50k.toLocaleString("en-US")}
                    </td>
                    <td className="whitespace-nowrap py-2 text-slate-700">
                      ${scenario.monthlyAt100k.toLocaleString("en-US")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500">
            Affiliate or referral income, hosting and tool costs, and taxes are not included.
            See the <Link to="/methodology" className="font-semibold text-blue-600 hover:underline">methodology</Link> for
            how RPM scenarios are modeled.
          </p>
        </Section>
      )}

      {/* Non-intrusive Ad Placement */}
      <AdSlot adKey="ed538d6117bc872dda2a37e0bea59024" width={728} height={90} />

      {page.keywordCluster && (
        <Section title="Keyword cluster">
          <p className="text-sm text-slate-600">
            Example search phrases this niche targets. Phrases are shown without search-volume
            claims; validate demand with your own keyword data before building.
          </p>
          <BulletList items={page.keywordCluster} />
          <p className="text-xs text-slate-500">
            Primary research phrase: {page.targetKeyword}
          </p>
        </Section>
      )}

      {page.competition && (
        <Section title={`Competition: ${page.competitionLevel || "qualitative assessment"}`}>
          <p className="text-sm leading-relaxed text-slate-700">{page.competition}</p>
        </Section>
      )}

      {page.buildSteps && (
        <Section title="How to build it">
          <ol className="list-decimal space-y-1.5 pl-5 text-sm text-slate-700">
            {page.buildSteps.map((step) => (
              <li key={step} className="break-words">{step}</li>
            ))}
          </ol>
        </Section>
      )}

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {page.monetization && (
          <Section title="Monetization">
            <BulletList items={page.monetization} />
          </Section>
        )}
        {page.risks && (
          <Section title="Risks and watch-outs">
            <BulletList items={page.risks} />
          </Section>
        )}
      </div>

      {page.faq && (
        <Section title="Frequently asked questions">
          <div className="space-y-4">
            {page.faq.map((item) => (
              <div key={item.q} className="space-y-1">
                <h3 className="text-sm font-bold text-slate-900">{item.q}</h3>
                <p className="text-sm leading-relaxed text-slate-700">{item.a}</p>
              </div>
            ))}
          </div>
        </Section>
      )}


      {NICHE_EVIDENCE[page.slug] && (
        <Section title="Sources & evidence">
          <p className="text-sm text-slate-600">
            Last checked: <time dateTime="2026-12-30">{EVIDENCE_CHECKED}</time>. Authority
            links below are <Badge tone="green">Verified source</Badge> (live on the check
            date). RPM and scenario figures on this page are{" "}
            <Badge tone="amber">Estimated</Badge> modeled benchmarks, not observed earnings.
            Search demand is <strong>not measured</strong> — we do not publish a search
            volume for this niche because we have no keyword-tool data for it yet; validate
            demand with your own keyword tool before building. Competition below is a
            qualitative assessment backed by the real tools we checked, not a difficulty score.
          </p>
          <div>
            <h3 className="text-sm font-bold text-slate-900">Authority sources</h3>
            <ul className="mt-1 list-disc space-y-1 pl-5 text-sm">
              {NICHE_EVIDENCE[page.slug].sources.map((src) => (
                <li key={src.url}>
                  <a href={src.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline">{src.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">Real competitors checked ({EVIDENCE_CHECKED})</h3>
            <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-slate-700">
              {NICHE_EVIDENCE[page.slug].competitors.map((c) => (
                <li key={c.url}>
                  <a href={c.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline">{c.name}</a>
                  {" — "}{c.note}
                </li>
              ))}
            </ul>
            <p className="mt-2 text-xs text-slate-500">
              These tools already exist, so this niche is not empty. A new entrant must win on
              clarity, speed, or a specific sub-audience — see the competition section above.
              Scoring formula and weights: <Link to="/methodology" className="font-semibold text-blue-600 hover:underline">Methodology</Link>.
            </p>
          </div>
        </Section>
      )}

      <Card className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900">Next steps</h2>
        <div className="flex flex-wrap gap-3">
          <Link to={`/discover?country=${page.country}`}>
            <Button size="sm">Discover niches</Button>
          </Link>
          <Link to="/website-rpm-calculator">
            <Button size="sm" variant="outline">Open the RPM calculator</Button>
          </Link>
          <Link to="/pricing">
            <Button size="sm" variant="outline">See pricing</Button>
          </Link>
          <Link to={`/countries/${guideSlug}`}>
            <Button size="sm" variant="ghost">{countryName} guide</Button>
          </Link>
        </div>
        {page.internalLinks && (
          <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
            {page.internalLinks.map((link) => (
              <li key={link.to + link.label}>
                <Link to={link.to} className="font-semibold text-blue-600 hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Card>

      <section className="space-y-3">
        <h2 className="text-lg font-bold text-slate-900">Related niche reports</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {relatedReports.map((item) => (
            <Link key={item.slug} to={item.path} className="group block">
              <Card className="h-full transition group-hover:border-blue-400">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge tone="blue">{item.countryName || item.country}</Badge>
                  <span className="text-xs text-slate-500">{item.estRpm} RPM</span>
                </div>
                <h3 className="mt-2 text-sm font-bold text-slate-900 group-hover:text-blue-600">
                  {item.title}
                </h3>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <footer className="space-y-2 border-t border-slate-200 pt-4 text-xs text-slate-500">
        <p>
          By {page.author} · Reviewed by {page.reviewedBy} ·{" "}
          <time dateTime={page.dateIso}>{page.date}</time>
        </p>
        {page.sources && (
          <p>
            <strong>Sources:</strong>{" "}
            {page.sources.map((source, index) => (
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
