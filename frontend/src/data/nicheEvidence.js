// Evidence block data for public niche reports.
// Every URL below was checked live on 30 Dec 2026. Competitors were found in
// web search results on the same date. We do NOT have keyword-tool search
// volume for these niches, so demand is labeled "not measured" — never
// invent a volume number here. Add volume only with tool name + date.
export const EVIDENCE_CHECKED = "30 Dec 2026";

export const NICHE_EVIDENCE = {
  "uk-freelance-tax-calculator": {
    sources: [
      { label: "HMRC — Understanding off-payroll working (IR35)", url: "https://www.gov.uk/guidance/understanding-off-payroll-working-ir35" },
      { label: "HMRC — Check employment status for tax (CEST)", url: "https://www.gov.uk/guidance/check-employment-status-for-tax" },
      { label: "GOV.UK — Self Assessment tax returns", url: "https://www.gov.uk/self-assessment-tax-returns" },
    ],
    competitors: [
      { name: "IR35 Guide calculator", url: "https://ir35guide.co.uk/", note: "Free inside vs outside IR35 take-home calculator, 2025/26 & 2026/27" },
      { name: "IR35.org calculator", url: "https://ir35.org/", note: "Free IR35 take-home calculator, no sign-up" },
      { name: "UK Calculator — IR35", url: "https://ukcalculator.com/ir35-calculator.html", note: "Inside vs outside IR35 pay comparison" },
    ],
  },
  "us-insurance-deductible-calculator": {
    sources: [
      { label: "NAIC — Consumer insurance guidance", url: "https://content.naic.org/consumer" },
    ],
    competitors: [
      { name: "PolicyholderEdge deductible calculator", url: "https://policyholderedge.com/deductible-calculator/", note: "Free deductible break-even calculator" },
      { name: "The Homeowner Guide deductible calculator", url: "https://www.thehomeownerguide.com/tools/deductible-break-even/", note: "Home deductible break-even tool" },
      { name: "A2Z Tools insurance deductible calculator", url: "https://www.a2z.tools/insurance-deductible-calculator", note: "Low vs high deductible comparison" },
    ],
  },
  "ca-mortgage-land-transfer-calculator": {
    sources: [
      { label: "Canada Revenue Agency — Home buyers' amount", url: "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-31270-home-buyers-amount.html" },
      { label: "CMHC — Mortgage loan insurance for consumers", url: "https://www.cmhc-schl.gc.ca/consumers/home-buying/mortgage-loan-insurance-for-consumers" },
    ],
    competitors: [
      { name: "Dibz land transfer tax calculator", url: "https://dibz.ca/land-transfer-tax-calculator/", note: "Ontario & Toronto land transfer tax calculator" },
      { name: "MortgageSkip land transfer tax calculator", url: "https://www.mortgageskip.ca/land-transfer-tax-calculator", note: "Ontario land transfer tax estimate by bracket" },
      { name: "CoinCompass Toronto land transfer tax", url: "http://coincompass.ca/calculators/toronto-land-transfer-tax", note: "Toronto + Ontario combined calculator" },
    ],
  },
  "de-b2b-saas-vat-invoice-generator": {
    sources: [
      { label: "Bundesministerium der Finanzen — Kleinunternehmer §19 UStG (2025 rules)", url: "https://www.bundesfinanzministerium.de/Content/DE/Downloads/BMF_Schreiben/Steuerarten/Umsatzsteuer/Umsatzsteuer-Anwendungserlass/2025-03-18-sonderregelung-kleinunternehmer.pdf?__blob=publicationFile&v=2" },
      { label: "BZSt — Federal Central Tax Office", url: "https://www.bzst.de/EN/Home/home_node.html" },
    ],
    competitors: [
      { name: "mytoolio invoice generator", url: "https://mytoolio.org/invoice-generator/", note: "German invoice PDF/XRechnung/ZUGFeRD with §19 note" },
      { name: "Invoice Generator 24", url: "https://invoice-generator24.com/", note: "Free VAT invoice generator with Kleinunternehmer toggle" },
      { name: "KleinBooks (WordPress)", url: "https://wordpress.org/plugins/kleinbooks/", note: "German quote-to-invoice plugin, §19 aware" },
    ],
  },
  "us-llc-formation-cost-estimator": {
    sources: [
      { label: "IRS — Limited liability company (LLC)", url: "https://www.irs.gov/businesses/small-businesses-self-employed/limited-liability-company-llc" },
      { label: "IRS — Employer ID numbers (EIN)", url: "https://www.irs.gov/businesses/small-businesses-self-employed/employer-id-numbers" },
    ],
    competitors: [
      { name: "Namilio LLC cost by state", url: "https://namilio.com/blog/llc-cost-by-state", note: "All-50-states formation + yearly fee table" },
      { name: "LLC Resources cost calculator", url: "https://llcresources.com/llc-cost-calculator/", note: "Free LLC cost-by-state calculator" },
      { name: "Freelance Money Desk LLC calculator", url: "https://www.freelancemoneydesk.com/2026/12/llc-cost-calculator.html", note: "Filing fee and 5-year cost by state" },
    ],
  },
  "eu-remote-work-tax-comparison": {
    sources: [
      { label: "BZSt — Germany (Federal Central Tax Office)", url: "https://www.bzst.de/EN/Home/home_node.html" },
      { label: "DGFiP — France (impots.gouv.fr)", url: "https://www.impots.gouv.fr/" },
      { label: "Belastingdienst — Netherlands", url: "https://www.belastingdienst.nl/" },
      { label: "Agencia Tributaria — Spain", url: "https://sede.agenciatributaria.gob.es/" },
    ],
    competitors: [
      { name: "Expatlas European nomad tax calculator", url: "https://www.expatlas.eu/tax", note: "Monthly take-home comparison across nomad-visa countries" },
      { name: "Move Borderless tax simulator", url: "https://moveborderless.com/tools/tax-simulator", note: "Digital nomad net income by country (illustrative)" },
      { name: "FinHesapla expat tax calculator", url: "https://finhesapla.com/en/digital-nomad-visa-expat-tax-calculator/", note: "Spain/Portugal/Dubai/Cyprus regime comparison" },
    ],
  },
};
