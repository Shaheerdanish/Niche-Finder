// UK freelance / IR35 take-home estimate, tax year 2026/27
// (6 April 2026 – 5 April 2027), England/Wales/Northern Ireland rates.
// Rates checked 30 Dec 2026 against GOV.UK/HMRC published rates:
// Personal Allowance £12,570 (tapers £1 per £2 over £100,000), income tax
// 20%/40%/45%, employee NI 8%/2%, employer NI 15% above £5,000,
// Class 4 NI 6%/2%, dividend allowance £500, dividend tax
// 10.75%/35.75%/39.35%, corporation tax 19% to £50k, 25% from £250k
// with marginal relief between. Simplified estimate, not tax advice.
// Excludes: student loans, pension relief detail, Scottish bands,
// benefits in kind, VAT, Employment Allowance, associated companies.

export const UK_TAX_YEAR = "2026/27";
export const UK_TAX_CHECKED = "30 Dec 2026";

const PA = 12570;
const BASIC_LIMIT = 50270;
const ADDITIONAL_LIMIT = 125140;

function personalAllowance(income) {
  if (income <= 100000) return PA;
  return Math.max(0, PA - Math.floor((income - 100000) / 2));
}

// Income tax on non-dividend income, assuming no other income.
export function incomeTax(income) {
  const pa = personalAllowance(income);
  const taxable = Math.max(0, income - pa);
  const basicBand = 37700;
  const higherBand = ADDITIONAL_LIMIT - PA; // taxable above basic up to additional threshold
  let tax = 0;
  tax += Math.min(taxable, basicBand) * 0.2;
  if (taxable > basicBand) tax += (Math.min(taxable, higherBand) - basicBand) * 0.4;
  if (taxable > higherBand) tax += (taxable - higherBand) * 0.45;
  return tax;
}

export function employeeNI(pay) {
  if (pay <= PA) return 0;
  return (Math.min(pay, BASIC_LIMIT) - PA) * 0.08 + Math.max(0, pay - BASIC_LIMIT) * 0.02;
}

export function employerNI(pay) {
  return Math.max(0, pay - 5000) * 0.15;
}

export function class4NI(profit) {
  if (profit <= PA) return 0;
  return (Math.min(profit, BASIC_LIMIT) - PA) * 0.06 + Math.max(0, profit - BASIC_LIMIT) * 0.02;
}

export function corporationTax(profit) {
  if (profit <= 0) return 0;
  if (profit <= 50000) return profit * 0.19;
  if (profit >= 250000) return profit * 0.25;
  // Marginal relief: 25% less 3/200 × (£250,000 − profit)
  return profit * 0.25 - (3 / 200) * (250000 - profit);
}

// Dividend tax stacked on top of salary/other income.
export function dividendTax(salary, dividends) {
  if (dividends <= 0) return 0;
  const pa = personalAllowance(salary + dividends);
  let remaining = dividends;
  let position = salary; // income already filling bands
  // Personal allowance covers salary first, then dividends.
  const paLeftForDividends = Math.max(0, pa - salary);
  const covered = Math.min(remaining, paLeftForDividends);
  remaining -= covered;
  position += covered;
  // £500 dividend allowance at 0%, still counts toward band position.
  const allowance = Math.min(remaining, 500);
  remaining -= allowance;
  position += allowance;
  let tax = 0;
  const bands = [
    [BASIC_LIMIT, 0.1075],
    [ADDITIONAL_LIMIT, 0.3575],
    [Infinity, 0.3935],
  ];
  for (const [limit, rate] of bands) {
    if (remaining <= 0) break;
    const inBand = Math.min(remaining, Math.max(0, limit - position));
    tax += inBand * rate;
    remaining -= inBand;
    position += inBand;
  }
  return tax;
}

const round = (n) => Math.round(n);

/**
 * Compare three structures on the same annual contract income.
 * Inside IR35: contract value is the total assignment rate, so employer
 * NI comes out of it before gross pay (simplified deemed-payment model).
 * Outside IR35: limited company, director salary £12,570, rest dividends.
 */
export function compareStructures(annualIncome, expenses = 0) {
  const income = Math.max(0, annualIncome || 0);
  const exp = Math.min(Math.max(0, expenses || 0), income);

  // Sole trader
  const soleProfit = income - exp;
  const soleTax = incomeTax(soleProfit);
  const soleNI = class4NI(soleProfit);
  const sole = {
    label: "Sole trader",
    gross: soleProfit,
    deductions: [
      ["Income tax", round(soleTax)],
      ["Class 4 National Insurance", round(soleNI)],
    ],
    takeHome: round(soleProfit - soleTax - soleNI),
  };

  // Inside IR35 (PAYE via umbrella/agency, employer NI from assignment rate)
  const insideBase = income - exp;
  // Solve gross + employerNI(gross) = insideBase
  let gross = insideBase;
  for (let i = 0; i < 20; i++) gross = insideBase - employerNI(gross);
  gross = Math.max(0, gross);
  const inTax = incomeTax(gross);
  const inNI = employeeNI(gross);
  const inside = {
    label: "Inside IR35 (PAYE)",
    gross: round(gross),
    deductions: [
      ["Employer NI (from assignment rate)", round(employerNI(gross))],
      ["Income tax", round(inTax)],
      ["Employee National Insurance", round(inNI)],
    ],
    takeHome: round(gross - inTax - inNI),
  };

  // Outside IR35 limited company
  const salary = Math.min(PA, income);
  const salEmployerNI = employerNI(salary);
  const companyProfit = Math.max(0, income - exp - salary - salEmployerNI);
  const corpTax = corporationTax(companyProfit);
  const dividends = Math.max(0, companyProfit - corpTax);
  const divTax = dividendTax(salary, dividends);
  const salTax = incomeTax(salary);
  const outside = {
    label: "Outside IR35 (limited company)",
    gross: round(salary + dividends),
    deductions: [
      ["Employer NI on salary", round(salEmployerNI)],
      ["Corporation tax", round(corpTax)],
      ["Dividend tax", round(divTax)],
      ["Income tax on salary", round(salTax)],
    ],
    takeHome: round(salary - salTax + dividends - divTax),
  };

  return { sole, inside, outside };
}
