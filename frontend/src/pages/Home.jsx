import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Globe2,
  Scale,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import PageContainer from "../components/layout/PageContainer";
import SEOHead from "../components/seo/SEOHEAD";
import Button from "../components/common/Button";
import Card from "../components/common/Card";
import Badge from "../components/common/Badge";
import EmailCapture from "../components/common/EmailCapture";
import { trackEvent } from "../utils/analytics";
import { DEFAULT_COUNTRIES, INDUSTRIES, PUBLIC_NICHE_PAGES } from "../data/publicNiches";

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Discover",
    desc: "Pick a target industry and country to surface localized, tool-friendly user problems.",
  },
  {
    step: "02",
    title: "Validate",
    desc: "Separate real evidence confidence from raw opportunity potential before building.",
  },
  {
    step: "03",
    title: "Analyze",
    desc: "Compare niches side by side across SEO difficulty, problem severity, and market fit.",
  },
  {
    step: "04",
    title: "Estimate",
    desc: "Model Low, Medium, and High display-ad RPM scenarios by monthly traffic and ad density.",
  },
];

const FAQS = [
  {
    q: "Are RPM and revenue figures guaranteed?",
    a: "No. All RPM and monthly revenue numbers are illustrative scenarios based on Tier-1 industry benchmarks, traffic volume, and ad density - not guaranteed ad earnings.",
  },
  {
    q: "Why does UntappedRPM separate Opportunity Score from Evidence Confidence?",
    a: "A niche can look attractive on paper while lacking verified keyword or competitor data. Evidence Confidence shows how much real data backs the score.",
  },
  {
    q: "Which countries are supported?",
    a: "UntappedRPM isolates research by country across the US, UK, Canada, Germany, France, Netherlands, and Spain so markets are never mixed.",
  },
];

export default function Home() {
  const navigate = useNavigate();
  const [industry, setIndustry] = useState("Personal Finance");
  const [country, setCountry] = useState("US");

  useEffect(() => {
    document.title = "UntappedRPM — Free High-RPM Niche Finder (US, UK, CA, EU)";
  }, []);

  function handleStart(e) {
    e.preventDefault();
    // No free-text industry in the event — location + preset country only.
    trackEvent("cta_click", { cta_location: "home_hero_discover", country });
    const params = new URLSearchParams({
      industry: industry.trim() || "Personal Finance",
      country,
    });
    navigate(`/discover?${params.toString()}`);
  }

  return (
    <div className="space-y-16 pb-8">
      <SEOHead title="UntappedRPM — Free High-RPM Niche Finder (US, UK, CA, EU)" description="Research country-isolated website niches solving real-world problems in the USA, UK, Canada, and Europe. Compare Evidence Confidence and illustrative RPM scenarios — not guaranteed earnings." canonicalPath="/" />
      {/* Hero */}
      <section className="border-b border-slate-200 bg-slate-900 py-14 text-white sm:py-20">
        <PageContainer>
          <div className="mx-auto max-w-3xl text-center space-y-5">
            <Badge tone="blue" className="bg-blue-500/15 text-blue-200 border-blue-400/30">
              Country-Isolated Tier-1 Research
            </Badge>
            <h1 className="break-words text-3xl font-extrabold tracking-tight sm:text-5xl">
              Find High-RPM Website Niches Solving Real Problems
            </h1>
            <p className="mx-auto max-w-2xl text-sm text-slate-300 sm:text-base">
              Evaluate country-specific demand, SEO competitiveness, and transparent revenue scenarios
              across North America and Europe, with Evidence Confidence shown separately from Opportunity Score.
            </p>

            <form
              onSubmit={handleStart}
              className="mt-6 flex flex-col gap-3 rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur sm:flex-row"
            >
              <input
                type="text"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                placeholder="Enter an industry (e.g., Solar Energy, Pet Insurance)..."
                className="min-h-[44px] min-w-0 flex-1 rounded-xl bg-white px-4 py-3 text-sm font-medium text-slate-900 outline-none"
              />
              <Button type="submit" size="lg" className="rounded-xl">
                <Sparkles className="h-4 w-4" />
                Discover Niches
              </Button>
            </form>

            <div className="flex flex-wrap justify-center gap-1.5">
              {INDUSTRIES.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setIndustry(item)}
                  className={`cursor-pointer min-h-[40px] rounded-md px-3 py-2 text-xs font-medium transition ${
                    industry === item
                      ? "bg-blue-600 text-white"
                      : "bg-white/10 text-slate-300 hover:bg-white/20"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap justify-center gap-2 pt-1">
              {DEFAULT_COUNTRIES.map((c) => (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => setCountry(c.code)}
                  className={`cursor-pointer inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                    country === c.code
                      ? "bg-white text-slate-900"
                      : "bg-white/10 text-slate-200 hover:bg-white/20"
                  }`}
                >
                  <Globe2 className="h-3.5 w-3.5" />
                  {c.code}
                </button>
              ))}
            </div>
          </div>
        </PageContainer>
      </section>

      {/* How It Works */}
      <PageContainer>
        <div className="space-y-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold text-slate-900">How UntappedRPM Works</h2>
            <p className="mt-1 text-sm text-slate-600">
              A structured 4-step workflow from raw problem discovery to illustrative revenue modeling.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS.map((item) => (
              <Card key={item.step} padding="p-5">
                <span className="text-xs font-bold text-blue-600">STEP {item.step}</span>
                <h3 className="mt-1 text-base font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </PageContainer>

      {/* Featured Opportunities */}
      <PageContainer>
        <div className="space-y-6">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Featured Tier-1 Opportunities</h2>
              <p className="mt-1 text-sm text-slate-600">
                Sample localized calculator niches across the UK, US, and Canada.
              </p>
            </div>
            <Link to="/discover" className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:underline">
              Open Discovery Workspace <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3 [&>*]:min-w-0">
            {PUBLIC_NICHE_PAGES.map((page) => (
              <Link key={page.slug} to={page.path} className="block group">
                <Card className="h-full transition group-hover:border-blue-400">
                  <div className="flex items-center justify-between gap-2">
                    <Badge tone="blue">{page.countryName || page.country}</Badge>
                    <span className="text-xs font-semibold text-slate-500">{page.estRpm} RPM</span>
                  </div>
                  <h3 className="mt-3 text-base font-bold text-slate-900 group-hover:text-blue-600">
                    {page.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">{page.problem}</p>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </PageContainer>

      {/* Why UntappedRPM */}
      <PageContainer>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 [&>*]:min-w-0">
          <Card>
            <Globe2 className="h-5 w-5 text-blue-600" />
            <h3 className="mt-3 text-base font-bold text-slate-900">Strict Country Isolation</h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Research US, UK, Canadian, German, French, Dutch, and Spanish markets independently.
            </p>
          </Card>
          <Card>
            <ShieldCheck className="h-5 w-5 text-emerald-600" />
            <h3 className="mt-3 text-base font-bold text-slate-900">Transparent Confidence</h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Opportunity Score (0-100) is always paired with Evidence Confidence (0-100%).
            </p>
          </Card>
          <Card>
            <BarChart3 className="h-5 w-5 text-blue-600" />
            <h3 className="mt-3 text-base font-bold text-slate-900">Illustrative RPM Ranges</h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Compare Low, Medium, and High scenarios instead of inflated ad-earnings promises.
            </p>
          </Card>
        </div>
      </PageContainer>

      {/* Email capture */}
      <PageContainer>
        <EmailCapture
          formName="nichepulse-email"
          heading="Get new high-RPM niche ideas by email"
          description="Occasional country-isolated niche ideas for the US, UK, Canada, and Europe, plus Pro launch news. No spam, unsubscribe anytime."
          cta="Subscribe Free"
          source="home"
        />
      </PageContainer>

      {/* FAQ */}
      <PageContainer>
        <Card className="bg-slate-50/70">
          <div className="flex items-center gap-2">
            <Scale className="h-5 w-5 text-blue-600" />
            <h2 className="text-xl font-bold text-slate-900">Frequently Asked Questions</h2>
          </div>
          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
            {FAQS.map((item) => (
              <div key={item.q} className="space-y-1.5">
                <h3 className="flex items-start gap-2 text-sm font-bold text-slate-900">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                  {item.q}
                </h3>
                <p className="pl-6 text-sm text-slate-600">{item.a}</p>
              </div>
            ))}
          </div>
        </Card>
      </PageContainer>
    </div>
  );
}
