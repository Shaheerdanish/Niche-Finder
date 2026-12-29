import { useMemo, useState } from "react";
import { compareStructures, UK_TAX_YEAR, UK_TAX_CHECKED } from "../../utils/ukTax";

const fmt = (n) => "£" + Math.round(n).toLocaleString("en-GB");

export default function Ir35Calculator() {
  const [dayRate, setDayRate] = useState(450);
  const [days, setDays] = useState(220);
  const [expenses, setExpenses] = useState(3000);
  const annual = Math.max(0, dayRate) * Math.max(0, days);
  const result = useMemo(() => compareStructures(annual, expenses), [annual, expenses]);
  const rows = [result.sole, result.inside, result.outside];
  const best = Math.max(...rows.map((r) => r.takeHome));

  const field = (label, value, set, max) => (
    <label className="block text-sm font-semibold text-slate-800">
      {label}
      <input
        type="number" min="0" max={max} value={value}
        onChange={(e) => set(Number(e.target.value))}
        className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-base font-normal"
      />
    </label>
  );

  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-700">
        Working example of the tool this report recommends. Enter a day rate and
        compare sole trader, inside IR35 (PAYE) and outside IR35 (limited company)
        take-home pay for UK tax year {UK_TAX_YEAR} (England, Wales &amp; Northern
        Ireland). Rates last checked {UK_TAX_CHECKED}.
      </p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {field("Day rate (£)", dayRate, setDayRate, 5000)}
        {field("Billable days per year", days, setDays, 365)}
        {field("Annual business expenses (£)", expenses, setExpenses, 100000)}
      </div>
      <p className="text-sm font-semibold text-slate-800">
        Annual contract income: {fmt(annual)}
      </p>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {rows.map((r) => (
          <div key={r.label} className={`rounded-xl border p-4 ${r.takeHome === best ? "border-emerald-400 bg-emerald-50" : "border-slate-200 bg-white"}`}>
            <h3 className="text-sm font-bold text-slate-900">{r.label}</h3>
            <p className="mt-2 text-2xl font-extrabold text-slate-900">{fmt(r.takeHome)}</p>
            <p className="text-xs text-slate-500">estimated annual take-home · {fmt(r.takeHome / 12)}/month</p>
            <ul className="mt-3 space-y-1 text-xs text-slate-700">
              {r.deductions.map(([label, amount]) => (
                <li key={label} className="flex justify-between gap-2">
                  <span>{label}</span><span className="font-semibold">−{fmt(amount)}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="text-xs leading-relaxed text-slate-500">
        Simplified estimate, not tax advice and not an IR35 status determination.
        Assumes no other income, no student loan or pension contributions, director
        salary of £12,570 with remaining profit taken as dividends, and employer
        National Insurance deducted from the inside-IR35 assignment rate. Scottish
        income-tax bands differ. Verify with{" "}
        <a className="font-semibold text-blue-600 hover:underline" href="https://www.gov.uk/guidance/understanding-off-payroll-working-ir35" target="_blank" rel="noreferrer">HMRC IR35 guidance</a>{" "}
        or a qualified accountant. Bookmark this page to re-run your numbers.
      </p>
    </div>
  );
}
