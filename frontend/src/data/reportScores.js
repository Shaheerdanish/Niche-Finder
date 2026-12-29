// Opportunity Score + Evidence Confidence for the 6 public reports.
// Inputs are editorial/modeled only: industry benchmark, calculator search
// intent, monetization routes named in each report, country benchmark.
// Search volume, competition difficulty, severity and growth are NOT
// measured for these reports, so those dimensions stay missing and
// Evidence Confidence stays low — that is the honest number.
import { computeLocalScore } from "../utils/scoring.js";

const INPUTS = {
  "uk-freelance-tax-calculator": { industry: "Personal Finance", country: "UK", monetization: "display_ads, finance_affiliate, affiliate" },
  "us-insurance-deductible-calculator": { industry: "Insurance", country: "US", monetization: "display_ads, finance_affiliate" },
  "ca-mortgage-land-transfer-calculator": { industry: "Real Estate", country: "CA", monetization: "display_ads, mortgage_lead_gen, finance_affiliate" },
  "de-b2b-saas-vat-invoice-generator": { industry: "B2B SaaS", country: "DE", monetization: "saas_affiliate, display_ads" },
  "us-llc-formation-cost-estimator": { industry: "Legal", country: "US", monetization: "formation_affiliate, display_ads" },
  "eu-remote-work-tax-comparison": { industry: "Remote Work Tools", country: "DE", monetization: "display_ads, finance_affiliate, affiliate" },
};

export function getReportScore(slug) {
  const input = INPUTS[slug];
  if (!input) return null;
  return computeLocalScore(
    {
      industry: input.industry,
      search_intent: "tool_calculator",
      monetization_type: input.monetization,
      source_type: "rule_based",
      problems: [],
    },
    input.country
  );
}

export const REPORT_SCORE_SLUGS = Object.keys(INPUTS);
