// Prerender static HTML shells for every public route after `vite build`.
// Each route gets a unique title/description/canonical/OG set, meaningful
// crawlable fallback body content (H1, answer-first intro, tables/FAQs where
// relevant), and route-appropriate JSON-LD. The React app replaces the
// fallback in #root for interactive visitors; crawlers and no-JS visitors
// still see real content. All RPM figures below are illustrative scenarios,
// never guaranteed earnings, and no keyword volumes are claimed.
import fs from "node:fs";
import path from "node:path";
import { getReportScore } from "../src/data/reportScores.js";
import { LEGAL_PAGES, LEGAL_UPDATED, LEGAL_UPDATED_ISO, CONTACT_EMAIL } from "../src/data/legalPages.js";
import { COUNTRY_GUIDES } from "../src/data/countryGuides.js";
import { NICHE_EVIDENCE, EVIDENCE_CHECKED } from "../src/data/nicheEvidence.js";

const distDir = path.resolve("dist");
const baseHtml = fs.readFileSync(path.join(distDir, "index.html"), "utf-8");
const ORIGIN = "https://niche-pulse.netlify.app";
const UPDATED = "19 Dec 2026";
const UPDATED_ISO = "2026-12-19";
const AUTHOR = "UntappedRPM Research";
function scoreText(slug) {
  const sc = getReportScore(slug);
  return sc
    ? `Opportunity Score ${sc.opportunity_score}/100 · Evidence Confidence ${sc.evidence_confidence}% (${sc.confidence_label}, modeled inputs; search volume not measured)`
    : "Score not published";
}

// ---------------------------------------------------------------------------
// Niche reports (illustrative RPM ranges mirror src/data/publicNiches.js)
// ---------------------------------------------------------------------------
const NICHES = [
  {
    slug: "uk-freelance-tax-calculator",
    h1: "UK Freelance & IR35 Tax Calculator",
    title: "UK Freelance & IR35 Tax Calculator Niche Report | UntappedRPM",
    description:
      "Niche breakdown, monetization model, and tool specification for a UK freelance and IR35 take-home pay calculator. Illustrative RPM scenarios, transparent evidence.",
    country: "United Kingdom (UK)",
    countryRoute: "/countries/uk",
    rpm: "$28-$48 USD",
    intro:
      "A UK freelance and IR35 take-home pay calculator is a strong high-RPM website niche because contractors and sole traders repeatedly need net-pay answers after HMRC Self-Assessment, National Insurance, and IR35 deductions, and accounting advertisers compete for that intent.",
    problem:
      "UK contractors and sole traders struggle to estimate net GBP income after income tax, National Insurance, student-loan repayments, and inside/outside IR35 treatment.",
    solution:
      "Build a free interactive take-home pay and IR35 calculator, updated for current HMRC thresholds, paired with accounting-software and business-banking affiliates.",
    faqs: [
      ["Why is this niche attractive in the UK specifically?",
       "The rules are UK-only: HMRC thresholds, National Insurance classes, and IR35 status cannot be answered by a generic US tax tool, so a localized calculator faces less direct competition."],
      ["How would this site make money?",
       "Display ads plus accounting-software, contractor-insurance, and business-banking affiliate referrals. The RPM range shown is an illustrative scenario, not a guarantee."],
      ["What must the tool get right to earn trust?",
       "Current tax-year thresholds, clear inside/outside IR35 assumptions, and a visible disclaimer that results are estimates, not personal tax advice."],
    ],
  },
  {
    slug: "us-insurance-deductible-calculator",
    h1: "US Insurance Deductible Break-Even Calculator",
    title: "US Insurance Deductible Break-Even Calculator Niche Report | UntappedRPM",
    description:
      "Niche breakdown for a US auto and health insurance deductible vs. premium break-even simulator, with illustrative RPM scenarios and monetization notes.",
    country: "United States (US)",
    countryRoute: "/countries/us",
    rpm: "$40-$80 USD",
    intro:
      "A US insurance deductible break-even calculator is a high-RPM niche because it answers a concrete money question - how many claim-free years before a higher deductible pays off - in one of the most advertiser-competitive verticals in the US market.",
    problem:
      "US auto, home, and health insurance shoppers cannot easily compare a lower premium against a higher deductible without modelling claim frequency and out-of-pocket risk.",
    solution:
      "Create a simple slider-based deductible break-even simulator monetized with display ads and quote-comparison referrals, with assumptions shown next to every result.",
    faqs: [
      ["Why does insurance carry higher illustrative RPMs?",
       "Insurance advertisers bid aggressively for US shoppers comparing policies, which tends to lift display-ad and referral values versus general-content niches. Figures here remain illustrative."],
      ["What inputs does the calculator need?",
       "Current premium, alternative premium, both deductibles, and an assumed claim frequency. Showing the break-even year makes the trade-off obvious."],
      ["What are the risks in this niche?",
       "Regulated advice boundaries and quote-accuracy expectations. Keep the tool educational, disclose assumptions, and avoid presenting estimates as quotes."],
    ],
  },
  {
    slug: "ca-mortgage-land-transfer-calculator",
    h1: "Canada Mortgage & Land Transfer Tax Calculator",
    title: "Canada Mortgage & Land Transfer Tax Calculator Niche Report | UntappedRPM",
    description:
      "Niche breakdown for a Canadian provincial land transfer tax, CMHC insurance, and mortgage stress-test tool, with illustrative RPM scenarios.",
    country: "Canada (CA)",
    countryRoute: "/countries/ca",
    rpm: "$25-$45 USD",
    intro:
      "A Canada mortgage and land transfer tax calculator works as a niche because closing costs differ by province and city, so first-time buyers need a localized all-in estimate that generic mortgage calculators do not provide.",
    problem:
      "Canadian homebuyers underestimate provincial land transfer tax, CMHC insurance, legal fees, and stress-test qualification when budgeting for a purchase.",
    solution:
      "Offer a province-by-province closing-cost calculator with first-time-buyer rebates, paired with mortgage-rate comparison and banking affiliates.",
    faqs: [
      ["Why does province-level detail matter?",
       "Land transfer tax, rebates, and rules vary across Ontario, British Columbia, Quebec, Alberta, and other provinces, and Toronto adds a municipal tax on top."],
      ["How would this site earn revenue?",
       "Display ads plus mortgage, banking, and real-estate referral partnerships. RPM figures on this page are illustrative scenarios only."],
      ["What keeps this tool defensible?",
       "Maintained provincial rates, rebate logic, CMHC premium tables, and transparent assumptions that large generic calculators often skip."],
    ],
  },
  {
    slug: "de-b2b-saas-vat-invoice-generator",
    h1: "Germany B2B SaaS & VAT Invoice Generator",
    title: "Germany B2B SaaS & Kleinunternehmer VAT Invoice Niche Report | UntappedRPM",
    description:
      "Niche breakdown for a German Kleinunternehmerregelung and B2B VAT invoice generator tool, with illustrative RPM scenarios and SaaS affiliate notes.",
    country: "Germany (DE)",
    countryRoute: "/countries/de",
    rpm: "$20-$38 USD",
    intro:
      "A German VAT invoice generator is a promising niche because freelancers must choose correctly between Kleinunternehmerregelung and standard Umsatzsteuer invoicing, and B2B accounting software pays well for that exact audience.",
    problem:
      "German freelancers and small agencies struggle with compliant invoice formatting, VAT thresholds, reverse-charge notes, and mandatory invoice fields.",
    solution:
      "Launch a free German-compliant invoice and VAT-threshold generator monetized with recurring B2B accounting and business-banking SaaS affiliates.",
    faqs: [
      ["What is the Kleinunternehmer decision users face?",
       "Eligible small businesses can invoice without charging VAT under the Kleinunternehmerregelung, but crossing thresholds changes their obligations, so a threshold tracker is valuable."],
      ["Why is monetization B2B-led here?",
       "Accounting and invoicing SaaS tools pay recurring affiliate commissions for business users, which can matter more than display-ad RPM alone."],
      ["What compliance detail must the tool handle?",
       "Mandatory invoice fields, correct VAT notes, and clear wording for Kleinunternehmer and reverse-charge cases, with a not-tax-advice disclaimer."],
    ],
  },
  {
    slug: "us-llc-formation-cost-estimator",
    h1: "US LLC Formation Cost Estimator",
    title: "US State LLC Formation Cost Estimator Niche Report | UntappedRPM",
    description:
      "Niche breakdown for a US 50-state LLC filing fee, annual report, and registered-agent cost estimator, with illustrative RPM scenarios.",
    country: "United States (US)",
    countryRoute: "/countries/us",
    rpm: "$30-$60 USD",
    intro:
      "A US LLC formation cost estimator is a strong niche because filing fees, annual reports, and registered-agent costs differ across all 50 states, and founders compare those costs right before buying formation services.",
    problem:
      "New founders are surprised by state filing fees, franchise taxes, annual-report deadlines, and registered-agent renewals after choosing a state to form in.",
    solution:
      "Build a 50-state first-year and five-year LLC cost estimator with a compliance checklist, paired with formation-service and registered-agent affiliates.",
    faqs: [
      ["Why compare five-year cost, not just filing fees?",
       "Some states are cheap to form in but expensive to maintain through annual reports or franchise taxes, so total cost changes the right answer."],
      ["How does this niche monetize?",
       "Formation-service, registered-agent, and business-banking affiliates plus display ads. The RPM range shown is illustrative, not guaranteed."],
      ["What data must stay current?",
       "State filing fees, annual-report fees and deadlines, and franchise-tax rules, each with a visible last-checked date."],
    ],
  },
  {
    slug: "eu-remote-work-tax-comparison",
    h1: "EU Remote Work Tax Comparison",
    title: "EU Remote Work & Cross-Border Tax Comparison Niche Report | UntappedRPM",
    description:
      "Niche breakdown for comparing European remote-work tax residency and social contribution rules, with illustrative RPM scenarios.",
    country: "Europe (DE, FR, NL, ES focus)",
    countryRoute: "/countries/nl",
    rpm: "$18-$32 USD",
    intro:
      "An EU remote-work tax comparison tool serves a growing audience of cross-border workers who must compare tax residency, social contributions, and net pay across countries such as Germany, France, the Netherlands, and Spain.",
    problem:
      "Remote workers comparing European countries lack clear side-by-side estimates of net pay, social contributions, and residency thresholds such as the 183-day rule.",
    solution:
      "Build an interactive net take-home and residency-day tracker paired with expat insurance, banking, and cross-border tax-service referrals.",
    faqs: [
      ["Why is cross-border comparison hard for users?",
       "Each country mixes income tax, social contributions, and residency rules differently, so gross salary alone never tells a remote worker what they keep."],
      ["Which countries should the tool cover first?",
       "Start where UntappedRPM already isolates research - Germany, France, the Netherlands, and Spain - then expand only with maintained local rules."],
      ["What disclaimer does this niche need?",
       "Results are educational estimates, not personal tax advice; residency and treaty outcomes depend on individual circumstances."],
    ],
  },
];

// ---------------------------------------------------------------------------
// Country guides
// ---------------------------------------------------------------------------
const COUNTRIES = [
  {
    slug: "us", name: "United States", code: "US", currency: "USD ($)",
    title: "US Website Niche Research & High-RPM Opportunities (2026) | UntappedRPM",
    description: "Explore high-RPM US website calculator niches across insurance, personal finance, tax, and legal formation, with illustrative RPM scenarios.",
    h1: "United States Website Niche Opportunities",
    intro: "The United States is the deepest high-RPM website market because advertiser competition in insurance, lending, tax, and B2B software is intense, and state-by-state rules create calculator niches a single generic tool cannot answer well.",
    drivers: [
      "Federal IRS self-employment tax and state-by-state income tax calculators",
      "Auto, home, and health insurance deductible vs. premium break-even simulators",
      "State LLC formation cost and registered-agent fee comparisons",
    ],
    monetization: "Display ads, financial affiliates, and B2B SaaS referrals.",
  },
  {
    slug: "uk", name: "United Kingdom", code: "UK", currency: "GBP (£)",
    title: "UK Website Niche Research & High-RPM Opportunities (2026) | UntappedRPM",
    description: "Discover UK-localized website tool niches including HMRC Self-Assessment, IR35, and Stamp Duty calculators, with illustrative RPM scenarios.",
    h1: "United Kingdom Website Niche Opportunities",
    intro: "The United Kingdom rewards website tools built around HMRC tax thresholds, IR35 contractor rules, and Stamp Duty tiers, because those answers are UK-specific and searched for at money-decision moments.",
    drivers: [
      "HMRC Self-Assessment, National Insurance, and IR35 take-home pay calculators",
      "England, Scotland (LBTT), and Wales (LTT) Stamp Duty estimators",
      "UK limited company vs. sole trader tax-efficiency comparisons",
    ],
    monetization: "UK display ads, accounting-software affiliates, and mortgage or contractor referrals.",
  },
  {
    slug: "ca", name: "Canada", code: "CA", currency: "CAD ($)",
    title: "Canadian Website Niche Research & High-RPM Opportunities (2026) | UntappedRPM",
    description: "Analyze Canadian website niches including provincial land transfer tax, GST/HST, and RRSP/TFSA calculators, with illustrative RPM scenarios.",
    h1: "Canada Website Niche Opportunities",
    intro: "Canada combines strong Tier-1 advertiser demand with province-specific rules across Ontario, British Columbia, Quebec, and Alberta that generic US tools miss, leaving room for localized calculators.",
    drivers: [
      "Provincial land transfer tax, CMHC insurance, and mortgage stress-test calculators",
      "CRA federal plus provincial income tax and GST/HST estimators",
      "TFSA vs. RRSP contribution and tax-refund comparison tools",
    ],
    monetization: "Display ads, Canadian banking and brokerage affiliates, and mortgage referrals.",
  },
  {
    slug: "de", name: "Germany", code: "DE", currency: "EUR (€)",
    title: "German Website Niche Research & High-RPM Opportunities (2026) | UntappedRPM",
    description: "Explore German market tool opportunities covering Kleinunternehmerregelung, GmbH costs, and Grunderwerbsteuer, with illustrative RPM scenarios.",
    h1: "Germany Website Niche Opportunities",
    intro: "Germany is Europe's largest digital ad market, where clear calculators for freelance VAT, property transfer tax, and company formation solve high-friction problems for a valuable business audience.",
    drivers: [
      "Kleinunternehmer vs. Umsatzsteuer (VAT) threshold and net-income calculators",
      "Bundesland-specific Grunderwerbsteuer and notary closing-cost estimators",
      "GmbH and UG formation cost and compliance checklists",
    ],
    monetization: "Display ads, German business-banking and accounting affiliates, and SaaS tools.",
  },
  {
    slug: "fr", name: "France", code: "FR", currency: "EUR (€)",
    title: "France Website Niche Research & High-RPM Opportunities (2026) | UntappedRPM",
    description: "Discover French website tool niches covering auto-entrepreneur URSSAF charges, TVA thresholds, and frais de notaire, with illustrative RPM scenarios.",
    h1: "France Website Niche Opportunities",
    intro: "France offers website niches around auto-entrepreneur social charges, TVA regimes, and property closing costs, where localized French-language calculators explain rules that generic tools oversimplify.",
    drivers: [
      "Auto-entrepreneur URSSAF social charge and net-revenue calculators",
      "Franchise en base de TVA threshold trackers and SASU vs. EURL comparisons",
      "Frais de notaire and mortgage eligibility estimators",
    ],
    monetization: "French display ads, accounting and neobank affiliates, and real-estate referrals.",
  },
  {
    slug: "nl", name: "Netherlands", code: "NL", currency: "EUR (€)",
    title: "Netherlands Website Niche Research & High-RPM Opportunities (2026) | UntappedRPM",
    description: "Analyze Dutch website niches including ZZP BTW/income tax, the 30% ruling, and mortgage (hypotheek) calculators, with illustrative RPM scenarios.",
    h1: "Netherlands Website Niche Opportunities",
    intro: "The Netherlands has strong Dutch and English search demand from ZZP freelancers, expats, and homeowners navigating Box 1 and Box 3 tax rules, the 30% ruling, and hypotheek limits.",
    drivers: [
      "ZZP net-income, zelfstandigenaftrek, and BTW (KOR) threshold calculators",
      "30% ruling expat salary and Box 3 wealth-tax estimators",
      "Maximum hypotheek, NHG limit, and overdrachtsbelasting tools",
    ],
    monetization: "Display ads, Dutch bookkeeping SaaS affiliates, and expat financial services.",
  },
  {
    slug: "es", name: "Spain", code: "ES", currency: "EUR (€)",
    title: "Spain Website Niche Research & High-RPM Opportunities (2026) | UntappedRPM",
    description: "Explore Spanish market tool opportunities for autonomo cuota, Modelo 303 IVA/IRPF, and Beckham Law tax calculators, with illustrative RPM scenarios.",
    h1: "Spain Website Niche Opportunities",
    intro: "Spain offers growing demand for self-employed autonomo contribution calculators, quarterly IVA and IRPF estimators, and digital-nomad tax tools that must reflect regional rules.",
    drivers: [
      "Autonomo income-bracket cuota and net take-home pay simulators",
      "Quarterly IVA (Modelo 303) and IRPF (Modelo 130) withholding estimators",
      "Beckham Law vs. standard IRPF and regional ITP property tax calculators",
    ],
    monetization: "Display ads, Spanish gestoria and accounting SaaS affiliates, and expat tax referrals.",
  },
];

// ---------------------------------------------------------------------------
// Core / legal / pricing routes
// ---------------------------------------------------------------------------
const CORE = [
  {
    route: "/discover", type: "tool",
    title: "Discover High-RPM Website Niches | UntappedRPM",
    description: "Search and filter country-isolated website niches by business model, search intent, problem severity, and Opportunity Score. RPM figures are illustrative scenarios.",
    h1: "Niche Discovery Workspace",
    intro: "Discover filters country-isolated website niches by business model, search intent, and problem severity across the US, UK, Canada, Germany, France, Netherlands, and Spain, so each market is judged on its own evidence.",
    body: ["Use Discover to shortlist problem-solving calculator and tool ideas, then open a niche report or run the RPM simulator before committing to build. Opportunity Score and Evidence Confidence are shown separately so an attractive idea with thin data never looks proven."],
  },
  {
    route: "/reports", type: "reports",
    title: "Tier-1 Website Niche Reports & Guides | UntappedRPM",
    description: "Browse curated, country-isolated website niche reports and interactive calculator ideas for Tier-1 markets, with illustrative RPM scenarios.",
    h1: "Tier-1 Niche Reports",
    intro: "UntappedRPM reports break down individual country-isolated calculator niches - the problem, the tool to build, illustrative RPM scenarios, and how the site would monetize - so you can compare opportunities before building.",
    body: ["Every report separates Opportunity Score from Evidence Confidence and labels revenue figures as illustrative scenarios. Start with a report below, then model your own traffic and RPM assumptions in the calculator."],
  },
  {
    route: "/website-rpm-calculator", type: "tool",
    title: "Website RPM & Profitability Simulator | UntappedRPM",
    description: "Model Low, Medium, and High display-ad RPM, affiliate income, and operating costs across Tier-1 countries. Illustrative scenarios, not guarantees.",
    h1: "Website Revenue & Profitability Simulator",
    intro: "The RPM simulator models Low, Medium, and High display-ad RPM, affiliate income, and operating costs so you can see what traffic a niche needs before it pays - figures are illustrative scenarios, never guaranteed earnings.",
    body: ["Enter expected monthly pageviews, an RPM scenario for your target country and vertical, and monthly costs. Compare the result against niche reports to sanity-check whether the opportunity is worth building."],
  },
  {
    route: "/compare", type: "tool",
    title: "Compare Website Niches Side by Side | UntappedRPM",
    description: "Compare Opportunity Score, Evidence Confidence, and modeled RPM scenarios across website niches. Illustrative estimates, not guaranteed earnings.",
    h1: "Compare Website Niches",
    intro: "Compare puts country-isolated website niches side by side across Opportunity Score, Evidence Confidence, and modeled RPM scenarios, so trade-offs between attractiveness and evidence stay visible.",
    body: ["Pick niches from the same country when possible: mixing markets hides the local rules and advertiser demand that make a calculator niche work."],
  },
  {
    route: "/watchlist", type: "private", noindex: true,
    title: "Saved Niche Watchlist | UntappedRPM",
    description: "Review and manage your saved high-RPM website niches in your browser watchlist.",
    h1: "Your Saved Niche Watchlist",
    intro: "Your watchlist keeps the high-RPM website niches you saved during research in this browser, ready to compare or model in the RPM simulator.",
    body: ["Watchlist entries are private to your browser, which is why this page is excluded from search indexes and the sitemap."],
  },
  {
    route: "/methodology", type: "page",
    title: "Scoring Methodology & Evidence Model | UntappedRPM",
    description: "Learn how UntappedRPM calculates Opportunity Score (0-100), Evidence Confidence, and country-isolated, illustrative RPM scenarios.",
    h1: "Scoring Methodology & Evidence Model",
    intro: "UntappedRPM scores every niche with an Opportunity Score from 0 to 100 and a separate Evidence Confidence rating, so a promising idea backed by thin data is never presented as proven.",
    body: [
      "Opportunity Score weighs problem severity, monetization potential, and country-specific demand signals. Evidence Confidence reflects how much of that score rests on verified data versus modeled estimates or missing inputs.",
      "RPM figures are Low, Medium, and High illustrative scenarios for a country and vertical, modelled in USD. They are planning aids, not earnings promises, and should be re-modeled with your own traffic assumptions in the RPM calculator.",
      "Built and reviewed by TOM (Founder). Corrections: shaheerdanish73@gmail.com. Update log: 30 Dec 2026 evidence sources checked (HMRC, IRS, CRA, BZSt), static legal pages, cookie consent, IR35 calculator; 29 Dec 2026 analytics tag fixed (consent-gated); 19 Dec 2026 first six reports published.",
    ],
  },
  {
    route: "/about", type: "page",
    title: "About UntappedRPM | UntappedRPM",
    description: "About UntappedRPM: our mission to help publishers research country-isolated, high-RPM website niches with transparent evidence.",
    h1: "About UntappedRPM",
    intro: "UntappedRPM helps independent publishers find high-RPM, problem-solving website niches without mixing country markets, and shows the evidence behind every score.",
    body: ["We research calculator and tool niches country by country across the US, UK, Canada, Germany, France, Netherlands, and Spain, publish the methodology behind our scores, and label every revenue figure as an illustrative scenario."],
  },
  {
    route: "/pricing", type: "page",
    title: "Pricing & Pro Waitlist | UntappedRPM",
    description: "UntappedRPM core niche research is free. See what is included today and join the Pro waitlist for deeper reports and exports.",
    h1: "Pricing",
    intro: "UntappedRPM core research - Discover, niche reports, country guides, Compare, and the RPM simulator - is free today, and a Pro tier is planned for deeper evidence, exports, and saved research workflows.",
    body: [
      "Free includes country-isolated niche discovery, public niche reports, country guides, side-by-side comparison, and Low/Medium/High RPM modeling with transparent Evidence Confidence.",
      "Pro is not on sale yet. Join the Pro waitlist on this page to be notified at launch; joining does not charge you or guarantee a launch date or price.",
    ],
    faqs: [
      ["Is UntappedRPM free to use?", "Yes. The core niche finder, reports, country guides, Compare, and RPM simulator are free today."],
      ["What will Pro include?", "Planned Pro features include deeper evidence views, exports, and saved research workflows. Final scope and price will be announced to the waitlist first."],
      ["Does joining the waitlist cost anything?", "No. The waitlist is an email notification list only; no payment is taken."],
    ],
  },
  {
    route: "/privacy-policy", type: "legal",
    title: "Privacy Policy | UntappedRPM",
    description: "How UntappedRPM handles personal data, cookies, analytics, advertising, and email signups, and the choices you have.",
    h1: "Privacy Policy",
    intro: "This Privacy Policy explains what data UntappedRPM collects when you use the niche finder, join an email list, or view pages with advertising, and how you can control that data.",
    legal: "privacy", body: [],
  },
  {
    route: "/terms-of-service", type: "legal",
    title: "Terms of Service | UntappedRPM",
    description: "The terms that govern use of UntappedRPM niche research, reports, calculators, and email lists.",
    h1: "Terms of Service",
    intro: "These Terms of Service govern your use of UntappedRPM, including niche reports, the RPM simulator, and email signups, and they make clear that research outputs are planning aids, not financial advice.",
    legal: "terms", body: [],
  },
  {
    route: "/disclaimer", type: "legal",
    title: "Disclaimer | UntappedRPM",
    description: "UntappedRPM scores and RPM figures are illustrative research scenarios, not financial, tax, or legal advice and not guaranteed earnings.",
    h1: "Disclaimer",
    intro: "All UntappedRPM Opportunity Scores, Evidence Confidence ratings, and RPM or revenue figures are illustrative research scenarios for planning - not financial, tax, or legal advice, and never a guarantee of earnings.",
    legal: "disclaimer", body: [],
  },
  {
    route: "/data-sources", type: "page",
    title: "Data Sources & Evidence Standards | UntappedRPM",
    description: "Where UntappedRPM niche, RPM, and country data comes from, how evidence is graded, and what is modeled versus verified.",
    h1: "Data Sources",
    intro: "UntappedRPM grades every input as verified, modeled, or missing, and Evidence Confidence shows how much of a niche score rests on each grade - this page explains the sources behind that grading.",
    body: [
      "Country rules and thresholds come from official sources such as tax authorities and regulators for each market. RPM scenarios are modeled planning ranges for a country and vertical, not measured earnings from any specific site.",
      "Where verified keyword or competitor data is unavailable, reports say so instead of inventing volumes. See the methodology page for how sources feed Opportunity Score and Evidence Confidence.",
    ],
  },
  {
    route: "/contact", type: "page",
    title: "Contact UntappedRPM | UntappedRPM",
    description: "Contact UntappedRPM with questions about niche reports, methodology, data corrections, or Pro waitlist access.",
    h1: "Contact UntappedRPM",
    intro: "Contact UntappedRPM about niche reports, scoring methodology, data corrections, or the Pro waitlist using the form on this page, and include the report or country your question concerns.",
    body: ["Data corrections are especially welcome: if a tax threshold, fee, or country rule in a report looks outdated, tell us the country and source so we can verify and update it."],
  },
];

// ---------------------------------------------------------------------------
// Route assembly
// ---------------------------------------------------------------------------
function nicheRoute(n) {
  return {
    route: `/niches/${n.slug}`, type: "niche", niche: n,
    title: n.title, description: n.description, h1: n.h1, intro: n.intro,
    body: [n.problem, n.solution],
    table: {
      caption: `${n.h1} at a glance (illustrative)`,
      head: ["Niche", "Country", "Illustrative RPM scenario", "Opportunity Score & Evidence Confidence"],
      rows: [[n.h1, n.country, n.rpm, scoreText(n.slug)]],
    },
    faqs: n.faqs,
  };
}

function countryRoute(c) {
  const related = NICHES.filter((n) => n.countryRoute === `/countries/${c.slug}`);
  const guide = COUNTRY_GUIDES[c.slug];
  const rows = guide
    ? guide.topNiches.map((t) => [t.niche, c.name, t.illustrativeRpm, t.whyItWorks])
    : related.map((n) => [n.h1, c.name, n.rpm, scoreText(n.slug)]);
  return {
    route: `/countries/${c.slug}`, type: "country", country: c,
    title: c.title, description: c.description, h1: c.h1, intro: c.intro,
    body: [
      guide ? guide.overview : "",
      guide ? `Tax and market context: ${guide.taxContext}` : "",
      `Local demand drivers in ${c.name} (${c.currency}) include: ${c.drivers.join("; ")}.`,
      `Monetization routes for ${c.name} tool sites: ${c.monetization} Revenue figures are illustrative scenarios, not guaranteed earnings.`,
    ].filter(Boolean),
    table: {
      caption: `${c.name} niche opportunities at a glance (illustrative)`,
      head: ["Niche / opportunity", "Country", "Illustrative RPM scenario", "Why it works"],
      rows,
    },
    faqs: [
      [`Why research ${c.name} niches separately from other countries?`,
       `Advertiser demand, tax and legal rules, currency (${c.currency}), and search behaviour in ${c.name} differ from other markets, so UntappedRPM isolates ${c.code} research instead of averaging it away.`],
      [`How do ${c.name} calculator sites make money?`,
       `${c.monetization} Any RPM range shown is an illustrative planning scenario, not a guarantee.`],
      [`Where should I start in the ${c.name} market?`,
       related.length
         ? `Start with the ${c.name} niche reports linked on this page, compare their Evidence Confidence, then model traffic and RPM in the simulator.`
         : `Start from the local demand drivers above, shortlist ideas in Discover filtered to ${c.code}, then model traffic and RPM in the simulator.`],
    ],
    related,
  };
}

const reportsRoute = CORE.find((r) => r.route === "/reports");
reportsRoute.table = {
  caption: "Published niche reports at a glance (illustrative)",
  head: ["Niche report", "Country", "Illustrative RPM scenario", "Opportunity Score & Evidence Confidence"],
  rows: NICHES.map((n) => [n.h1, n.country, n.rpm, scoreText(n.slug)]),
};
reportsRoute.faqs = [
  ["Are the RPM figures in these reports guaranteed?",
   "No. Every RPM range is an illustrative Low-to-High planning scenario for that country and vertical, not measured or guaranteed earnings."],
  ["How should I choose between reports?",
   "Compare Opportunity Score together with Evidence Confidence, prefer niches in a country whose rules you can maintain, then model your own traffic in the RPM calculator."],
];

const ROUTES = [
  ...CORE,
  ...COUNTRIES.map(countryRoute),
  ...NICHES.map(nicheRoute),
];

// ---------------------------------------------------------------------------
// HTML helpers
// ---------------------------------------------------------------------------
function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function setTag(html, regex, replacement) {
  if (regex.test(html)) return html.replace(regex, replacement);
  return html.replace(/<\/head>/, `    ${replacement}\n  </head>`);
}

function setMeta(html, attr, name, value) {
  const tag = `<meta ${attr}="${name}" content="${escapeHtml(value)}" />`;
  return setTag(html, new RegExp(`<meta[^>]*${attr}="${name}"[^>]*>`), tag);
}

function jsonLd(data) {
  return `<script type="application/ld+json">${JSON.stringify(data)}</script>`;
}

function breadcrumb(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, route], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: `${ORIGIN}${route}`,
    })),
  };
}

function schemaFor(r) {
  const url = `${ORIGIN}${r.route}`;
  const blocks = [];
  if (r.type === "niche") {
    blocks.push({
      "@context": "https://schema.org",
      "@type": "Article",
      headline: r.h1,
      description: r.description,
      author: { "@type": "Organization", name: AUTHOR },
      publisher: {
        "@type": "Organization",
        name: "UntappedRPM",
        logo: { "@type": "ImageObject", url: `${ORIGIN}/logo.png` },
      },
      datePublished: UPDATED_ISO,
      dateModified: UPDATED_ISO,
      mainEntityOfPage: url,
      inLanguage: "en",
    });
    blocks.push(breadcrumb([["Home", "/"], ["Niche Reports", "/reports"], [r.h1, r.route]]));
  } else if (r.type === "country") {
    blocks.push(breadcrumb([["Home", "/"], [r.h1, r.route]]));
    blocks.push({
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: r.h1,
      itemListElement: r.table.rows.map((row, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: row[0],
      })),
    });
  } else if (r.type === "reports") {
    blocks.push(breadcrumb([["Home", "/"], ["Niche Reports", "/reports"]]));
    blocks.push({
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: r.h1,
      itemListElement: NICHES.map((n, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: n.h1,
        url: `${ORIGIN}/niches/${n.slug}`,
      })),
    });
  }
  return blocks.map(jsonLd).join("\n    ");
}

const NAV = [
  ["/", "Home"],
  ["/discover", "Discover Niches"],
  ["/reports", "Niche Reports"],
  ["/website-rpm-calculator", "Website RPM Calculator"],
  ["/compare", "Compare Markets"],
  ["/methodology", "Scoring Methodology"],
  ["/data-sources", "Data Sources"],
  ["/pricing", "Pricing"],
  ["/about", "About"],
  ["/contact", "Contact"],
];

function fallbackBody(r) {
  const parts = [];
  parts.push(`<nav aria-label="Breadcrumb">${NAV.slice(0, 6).map(([href, label]) => `<a href="${href}">${label}</a>`).join(" · ")}</nav>`);
  parts.push(`<h1>${escapeHtml(r.h1)}</h1>`);
  if (["niche", "country", "reports"].includes(r.type)) {
    parts.push(`<p>By ${AUTHOR} · Updated <time datetime="${UPDATED_ISO}">${UPDATED}</time></p>`);
  }
  parts.push(`<p>${escapeHtml(r.intro)}</p>`);
  if (r.type === "niche") {
    parts.push(`<p><strong>${escapeHtml(scoreText(r.niche.slug))}</strong>. See <a href="/methodology">scoring methodology</a> for the exact weights and formula.</p>`);
    const ev = NICHE_EVIDENCE[r.niche.slug];
    if (ev) {
      parts.push(`<h2>Sources &amp; evidence</h2>`);
      parts.push(`<p>Report first published ${UPDATED}; evidence last checked <time datetime="2026-12-30">${EVIDENCE_CHECKED}</time>. Authority links below are <strong>Verified source</strong> (checked live on that date). Scores and RPM figures are <strong>Estimated / modeled</strong>. Search volume is not measured yet, so no volume number is claimed.</p>`);
      parts.push(`<ul>${ev.sources.map((s) => `<li><a href="${escapeHtml(s.url)}" rel="noopener noreferrer">${escapeHtml(s.label)}</a> — Verified source</li>`).join("")}</ul>`);
      parts.push(`<p>Real competitors checked ${EVIDENCE_CHECKED}:</p>`);
      parts.push(`<ul>${ev.competitors.map((c) => `<li><a href="${escapeHtml(c.url)}" rel="noopener noreferrer">${escapeHtml(c.name)}</a> — ${escapeHtml(c.note)}</li>`).join("")}</ul>`);
    }
    if (r.niche.slug === "uk-freelance-tax-calculator") {
      parts.push(`<p>This report includes a working UK Freelance Net Income &amp; IR35 Calculator (tax year 2026/27) comparing sole trader, inside IR35 PAYE and outside IR35 limited company take-home pay. Enable JavaScript to run it; results are estimates, not tax advice.</p>`);
    }
  }
  for (const p of r.body || []) parts.push(`<p>${escapeHtml(p)}</p>`);
  if (r.legal) {
    const legal = LEGAL_PAGES[r.legal];
    parts.push(`<p>Last updated: <time datetime="${LEGAL_UPDATED_ISO}">${LEGAL_UPDATED}</time> · Contact: <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a></p>`);
    for (const [heading, paragraphs] of legal.sections) {
      parts.push(`<h2>${escapeHtml(heading)}</h2>`);
      for (const p of paragraphs) parts.push(`<p>${escapeHtml(p)}</p>`);
    }
  }

  if (r.table) {
    const head = r.table.head.map((h) => `<th scope="col">${escapeHtml(h)}</th>`).join("");
    const rows = r.table.rows
      .map((row) => `<tr>${row.map((cell, i) => (i === 0 ? `<th scope="row">${escapeHtml(cell)}</th>` : `<td>${escapeHtml(cell)}</td>`)).join("")}</tr>`)
      .join("\n          ");
    parts.push(
      `<table>\n        <caption>${escapeHtml(r.table.caption)}</caption>\n        <thead><tr>${head}</tr></thead>\n        <tbody>\n          ${rows}\n        </tbody>\n      </table>`
    );
  }

  if (r.type === "niche") {
    parts.push(`<p>Country guide: <a href="${r.niche.countryRoute}">${escapeHtml(r.niche.country)} website niche opportunities</a>. Model revenue with the <a href="/website-rpm-calculator">Website RPM Calculator</a> or browse all <a href="/reports">niche reports</a>.</p>`);
  }
  if (r.type === "country" && r.related.length) {
    parts.push(`<ul>${r.related.map((n) => `<li><a href="/niches/${n.slug}">${escapeHtml(n.h1)} niche report</a></li>`).join("")}</ul>`);
  }
  if (r.type === "reports") {
    parts.push(`<ul>${NICHES.map((n) => `<li><a href="/niches/${n.slug}">${escapeHtml(n.h1)} niche report</a> (${escapeHtml(n.country)})</li>`).join("")}</ul>`);
    parts.push(`<ul>${COUNTRIES.map((c) => `<li><a href="/countries/${c.slug}">${escapeHtml(c.name)} website niche guide</a></li>`).join("")}</ul>`);
  }

  if (r.faqs && r.faqs.length) {
    parts.push(`<h2>Frequently asked questions</h2>`);
    for (const [q, a] of r.faqs) {
      parts.push(`<h3>${escapeHtml(q)}</h3>\n        <p>${escapeHtml(a)}</p>`);
    }
  }

  if (["niche", "country", "reports"].includes(r.type)) {
    parts.push(
      `<p>Sources and method: see <a href="/data-sources">Data Sources</a> and <a href="/methodology">Scoring Methodology</a>. RPM and revenue figures are illustrative scenarios, not guaranteed earnings; see the <a href="/disclaimer">Disclaimer</a>.</p>`
    );
  }

  parts.push(`<ul>${NAV.map(([href, label]) => `<li><a href="${href}">${label}</a></li>`).join("")}</ul>`);
  parts.push(`<noscript><p><strong>JavaScript is disabled.</strong> Enable JavaScript to use the interactive niche finder, evidence filters, and RPM simulator.</p></noscript>`);

  return `<div id="root">\n      <div class="app-shell" aria-hidden="true"><img src="/logo.png" alt="" width="72" height="72" /><div class="brand">UntappedRPM</div><div class="spinner"></div></div>\n      <main class="seo-fallback">\n        ${parts.join("\n        ")}\n      </main>\n    </div>`;
}

function buildRouteHtml(r) {
  const url = `${ORIGIN}${r.route}`;
  let out = baseHtml;

  // Home-only schema (WebApplication + FAQPage) must not leak onto other
  // routes; Organization + WebSite stay sitewide from index.html.
  out = out.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>\s*/g,
    (block) => (/"@type":\s*"(WebApplication|FAQPage)"/.test(block) ? "" : block)
  );

  out = setTag(out, /<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(r.title)}</title>`);
  out = setMeta(out, "name", "description", r.description);
  out = setMeta(out, "name", "robots", r.noindex ? "noindex, nofollow" : "index, follow");
  out = setTag(
    out,
    /<link[^>]*rel="canonical"[^>]*>/,
    `<link rel="canonical" href="${url}" />`
  );
  out = setMeta(out, "property", "og:type", r.type === "niche" ? "article" : "website");
  out = setMeta(out, "property", "og:url", url);
  out = setMeta(out, "property", "og:title", r.title);
  out = setMeta(out, "property", "og:description", r.description);
  out = setMeta(out, "name", "twitter:title", r.title);
  out = setMeta(out, "name", "twitter:description", r.description);
  // Versioned OG cover (Batch 2) + alt text on every route, so no stale
  // pre-rename share image survives in social caches.
  out = setMeta(out, "property", "og:image", `${ORIGIN}/og-cover-v2.png`);
  out = setMeta(out, "property", "og:image:alt", "UntappedRPM \u2014 Free High-RPM Niche Finder for Tier-1 Markets");
  out = setMeta(out, "name", "twitter:image", `${ORIGIN}/og-cover-v2.png`);
  out = setMeta(out, "name", "twitter:image:alt", "UntappedRPM \u2014 Free High-RPM Niche Finder for Tier-1 Markets");

  const schema = schemaFor(r);
  if (schema) out = out.replace(/<\/head>/, `    ${schema}\n  </head>`);

  // Replace the #root fallback without touching sibling nodes (the hidden
  // Netlify Forms detection forms live outside #root in index.html).
  const rootStart = out.indexOf('<div id="root">');
  if (rootStart === -1) throw new Error("prerender: #root not found in dist/index.html");
  const afterRoot = out.slice(rootStart);
  const boundary = afterRoot.search(/<!-- Netlify Forms|<form |<\/body>/);
  const segment = boundary === -1 ? afterRoot : afterRoot.slice(0, boundary);
  const rootEnd = segment.lastIndexOf("</div>");
  if (rootEnd === -1) throw new Error("prerender: #root closing tag not found");
  out = out.slice(0, rootStart) + fallbackBody(r) + out.slice(rootStart + rootEnd + "</div>".length);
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
    type: "page",
    noindex: true,
    title: "404 - Page Not Found | UntappedRPM",
    description: "The requested page could not be found on UntappedRPM.",
    h1: "404 - Page Not Found",
    intro: "The page you requested does not exist on UntappedRPM. Use the links below to explore niche discovery, reports, country guides, and the RPM calculator.",
    body: [],
  }),
  "utf-8"
);

console.log(`Prerendered ${ROUTES.length} routes + 404.html`);
