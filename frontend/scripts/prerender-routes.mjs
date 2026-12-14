import fs from "node:fs";
import path from "node:path";

const distDir = path.resolve("dist");
const baseHtml = fs.readFileSync(path.join(distDir, "index.html"), "utf-8");
const ORIGIN = "https://niche-pulse.netlify.app";

const ROUTES = [
  {
    route: "/discover",
    title: "Discover High-RPM Website Niches | NichePulse",
    description: "Search and filter country-isolated website niches by business model, search intent, problem severity, and Opportunity Score.",
    h1: "Niche Discovery Workspace",
    intro: "Filter country-isolated website niches by business model, search intent, and severity across US, UK, Canada, Germany, France, Netherlands, and Spain.",
  },
  {
    route: "/reports",
    title: "Tier-1 Website Niche Reports & Guides | NichePulse",
    description: "Browse curated, country-isolated website niche reports and interactive calculator ideas for Tier-1 markets.",
    h1: "Tier-1 Niche Reports",
    intro: "Explore deep-dive niche reports with localized calculator opportunities and revenue benchmarks.",
  },
  {
    route: "/website-rpm-calculator",
    title: "Website RPM & Profitability Simulator | NichePulse",
    description: "Model Low, Medium, and High display-ad RPM, affiliate income, and operating costs across Tier-1 countries.",
    h1: "Website Revenue & Profitability Simulator",
    intro: "Model gross display-ad revenue, affiliate income, and monthly operating costs across Low, Medium, and High scenarios. Figures are illustrative, not guaranteed.",
  },
  {
    route: "/compare",
    title: "Compare Website Niches Side by Side | NichePulse",
    description: "Compare Opportunity Score, Evidence Confidence, and modeled RPM scenarios across profitable website niches.",
    h1: "Compare Website Niches",
    intro: "Evaluate country-isolated website niches side by side across Opportunity Score, Evidence Confidence, and RPM potential.",
  },
  {
    route: "/watchlist",
    title: "Saved Niche Watchlist | NichePulse",
    description: "Review and manage your saved high-RPM website niches in your browser watchlist.",
    h1: "Your Saved Niche Watchlist",
    intro: "Track promising high-RPM website niches you saved during research.",
  },
  {
    route: "/methodology",
    title: "Scoring Methodology & Evidence Model | NichePulse",
    description: "Learn how NichePulse calculates Opportunity Score (0-100), Evidence Confidence, and country-isolated RPM scenarios.",
    h1: "Scoring Methodology & Evidence Model",
    intro: "Understand how Opportunity Score (0-100) and Evidence Confidence are calculated from verified, modeled, and missing data.",
  },
  {
    route: "/about",
    title: "About NichePulse | NichePulse",
    description: "About NichePulse: our mission to help publishers research country-isolated, high-RPM website niches with transparent evidence.",
    h1: "About NichePulse",
    intro: "NichePulse helps independent publishers find high-RPM, problem-solving website niches without mixing country markets.",
  },
  {
    route: "/countries/us",
    title: "US Website Niche Research & High-RPM Opportunities (2026) | NichePulse",
    description: "Explore high-RPM US website calculator niches across insurance, personal finance, tax, and legal formation.",
    h1: "United States Website Niche Opportunities",
    intro: "Explore US-isolated high-RPM niches in insurance, IRS self-employment tax, personal finance, and LLC formation.",
  },
  {
    route: "/countries/uk",
    title: "UK Website Niche Research & High-RPM Opportunities (2026) | NichePulse",
    description: "Discover UK-localized website tool niches including HMRC Self-Assessment, IR35, and Stamp Duty calculators.",
    h1: "United Kingdom Website Niche Opportunities",
    intro: "Discover UK-isolated website tool niches built around HMRC tax, IR35, and Stamp Duty calculators.",
  },
  {
    route: "/countries/ca",
    title: "Canadian Website Niche Research & High-RPM Opportunities (2026) | NichePulse",
    description: "Analyze Canadian website niches including provincial land transfer tax, GST/HST, and RRSP/TFSA calculators.",
    h1: "Canada Website Niche Opportunities",
    intro: "Analyze Canadian high-RPM tool niches covering provincial land transfer tax, CRA income tax, and TFSA vs. RRSP.",
  },
  {
    route: "/countries/de",
    title: "German Website Niche Research & High-RPM Opportunities (2026) | NichePulse",
    description: "Explore German market tool opportunities covering Kleinunternehmerregelung, GmbH costs, and Grunderwerbsteuer.",
    h1: "Germany Website Niche Opportunities",
    intro: "Explore German market tool opportunities for Kleinunternehmer VAT, Grunderwerbsteuer, and GmbH costs.",
  },
  {
    route: "/countries/fr",
    title: "France Website Niche Research & High-RPM Opportunities (2026) | NichePulse",
    description: "Discover French website tool niches covering auto-entrepreneur URSSAF charges, TVA thresholds, and frais de notaire.",
    h1: "France Website Niche Opportunities",
    intro: "Discover French website tool niches covering auto-entrepreneur URSSAF charges, TVA thresholds, and frais de notaire.",
  },
  {
    route: "/countries/nl",
    title: "Netherlands Website Niche Research & High-RPM Opportunities (2026) | NichePulse",
    description: "Analyze Dutch website niches including ZZP BTW/income tax, 30% ruling, and mortgage (hypotheek) calculators.",
    h1: "Netherlands Website Niche Opportunities",
    intro: "Analyze Dutch website niches including ZZP BTW/income tax, 30% ruling, and hypotheek calculators.",
  },
  {
    route: "/countries/es",
    title: "Spain Website Niche Research & High-RPM Opportunities (2026) | NichePulse",
    description: "Explore Spanish market tool opportunities for autonomo cuota, Modelo 303 IVA/IRPF, and Beckham Law tax calculators.",
    h1: "Spain Website Niche Opportunities",
    intro: "Explore Spanish market tool opportunities for autonomo cuota, Modelo 303 IVA/IRPF, and Beckham Law tax calculators.",
  },
  {
    route: "/niches/uk-freelance-tax-calculator",
    title: "UK Freelance & IR35 Tax Calculator Niche Report | NichePulse",
    description: "Niche breakdown, monetization model, and tool specification for a UK freelance and IR35 take-home pay calculator.",
    h1: "UK Freelance & IR35 Tax Calculator",
    intro: "Deep-dive niche report for UK contractor and sole-trader tax calculation tools.",
  },
  {
    route: "/niches/us-insurance-deductible-calculator",
    title: "US Insurance Deductible Break-Even Calculator Niche Report | NichePulse",
    description: "Niche breakdown for a US auto and health insurance deductible vs. premium break-even simulator.",
    h1: "US Insurance Deductible Break-Even Calculator",
    intro: "Deep-dive niche report for US insurance deductible comparison and high-RPM monetization.",
  },
  {
    route: "/niches/ca-mortgage-land-transfer-calculator",
    title: "Canada Mortgage & Land Transfer Tax Calculator Niche Report | NichePulse",
    description: "Niche breakdown for a Canadian provincial land transfer tax, CMHC insurance, and mortgage stress-test tool.",
    h1: "Canada Mortgage & Land Transfer Tax Calculator",
    intro: "Deep-dive niche report for Canadian homebuyer closing-cost and mortgage calculators.",
  },
  {
    route: "/niches/de-b2b-saas-vat-invoice-generator",
    title: "Germany B2B SaaS & Kleinunternehmer VAT Invoice Niche Report | NichePulse",
    description: "Niche breakdown for a German Kleinunternehmerregelung and B2B VAT invoice generator tool.",
    h1: "Germany B2B SaaS & VAT Invoice Generator",
    intro: "Deep-dive niche report for German freelance VAT and invoicing tools.",
  },
  {
    route: "/niches/us-llc-formation-cost-estimator",
    title: "US State LLC Formation Cost Estimator Niche Report | NichePulse",
    description: "Niche breakdown for a US 50-state LLC filing fee, annual report, and registered-agent cost estimator.",
    h1: "US LLC Formation Cost Estimator",
    intro: "Deep-dive niche report for US small-business LLC formation cost comparison tools.",
  },
  {
    route: "/niches/eu-remote-work-tax-comparison",
    title: "EU Remote Work & Cross-Border Tax Comparison Niche Report | NichePulse",
    description: "Niche breakdown for comparing European remote-work tax residency and social contribution rules.",
    h1: "EU Remote Work Tax Comparison",
    intro: "Deep-dive niche report for European cross-border remote worker tax comparison tools.",
  },
];

function escapeHtml(s) {
  const amp = String.fromCharCode(38);
  return s
    .replace(/&/g, amp + "amp;")
    .replace(/</g, amp + "lt;")
    .replace(/>/g, amp + "gt;")
    .replace(/"/g, amp + "#34;");
}

function buildRouteHtml({ route, title, description, h1, intro, noindex = false }) {
  const url = `${ORIGIN}${route}`;
  let out = baseHtml;
  out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`);
  out = out.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="description" content="${escapeHtml(description)}" />`
  );
  out = out.replace(
    /<link rel="canonical" href="[^"]*" \/>/,
    noindex ? `<meta name="robots" content="noindex, nofollow" />` : `<link rel="canonical" href="${url}" />`
  );
  if (noindex) {
    out = out.replace(/<meta name="robots" content="index, follow" \/>\s*/, "");
  }
  out = out.replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`);
  out = out.replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${escapeHtml(title)}" />`);
  out = out.replace(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${escapeHtml(title)}" />`);

  const fallback = `<div id="root">
      <main style="max-width:760px;margin:48px auto;padding:0 20px;font-family:system-ui,-apple-system,sans-serif;line-height:1.6;color:#0f172a;">
        <h1>${escapeHtml(h1)}</h1>
        <p>${escapeHtml(intro)}</p>
        <ul>
          <li><a href="/">Home</a></li>
          <li><a href="/discover">Discover Niches</a></li>
          <li><a href="/reports">Niche Reports</a></li>
          <li><a href="/website-rpm-calculator">Website RPM Calculator</a></li>
          <li><a href="/compare">Compare Markets</a></li>
          <li><a href="/methodology">Scoring Methodology</a></li>
        </ul>
      </main>
    </div>`;

  out = out.replace(/<div id="root">[\s\S]*?<\/div>/, fallback);
  return out;
}

for (const r of ROUTES) {
  const targetDir = path.join(distDir, r.route.replace(/^\//, ""));
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, "index.html"), buildRouteHtml(r), "utf-8");
}

fs.writeFileSync(
  path.join(distDir, "404.html"),
  buildRouteHtml({
    route: "/404",
    title: "404 - Page Not Found | NichePulse",
    description: "The requested page could not be found on NichePulse.",
    h1: "404 - Page Not Found",
    intro: "The page you requested does not exist. Use the links below to explore NichePulse.",
    noindex: true,
  }),
  "utf-8"
);

console.log(`Prerendered ${ROUTES.length} routes + 404.html`);
