import { useEffect, useState } from "react";
import { api } from "../api";
import PageContainer from "../components/layout/PageContainer";
import SEOHead from "../components/seo/SEOHEAD";
import Card from "../components/common/Card";
import { DEFAULT_COUNTRIES } from "../data/publicNiches";

export default function Compare() {
  const [country, setCountry] = useState("US");
  const [niches, setNiches] = useState([]);

  useEffect(() => {
    document.title = "Compare Niches | NichePulse";
  }, []);

  useEffect(() => {
    api.listNiches(country).then(setNiches).catch(() => setNiches([]));
  }, [country]);

  return (
    <PageContainer className="py-8 space-y-6">
      <SEOHead title="Compare Website Niches Side by Side | NichePulse" description="Compare Opportunity Score, Evidence Confidence, and modeled RPM scenarios across profitable website niches." canonicalPath="/compare" />
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Compare Saved Niches</h1>
          <p className="mt-1 text-sm text-slate-600">
            Side-by-side overview of discovered niches in a single isolated market.
          </p>
        </div>
        <select
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-800"
        >
          {DEFAULT_COUNTRIES.map((c) => (
            <option key={c.code} value={c.code}>
              {c.code}  -  {c.name}
            </option>
          ))}
        </select>
      </div>

      <Card padding="p-0" className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Niche</th>
              <th className="px-4 py-3">Industry</th>
              <th className="px-4 py-3">Country</th>
              <th className="px-4 py-3">Problem Summary</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {niches.length === 0 ? (
              <tr>
                <td colSpan="4" className="px-4 py-8 text-center text-slate-500">
                  No niches discovered for {country} yet. Run discovery first to compare them here.
                </td>
              </tr>
            ) : (
              niches.map((n) => (
                <tr key={n.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-semibold text-slate-900">{n.name}</td>
                  <td className="px-4 py-3 text-slate-600">{n.industry}</td>
                  <td className="px-4 py-3 text-slate-600">{n.target_country}</td>
                  <td className="px-4 py-3 text-slate-600">{n.problem_statement}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </Card>
    </PageContainer>
  );
}
