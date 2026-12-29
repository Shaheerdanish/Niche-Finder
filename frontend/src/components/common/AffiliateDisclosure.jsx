// Affiliate structure only — no affiliate links live yet (2026-12-30).
// When links are added: disclosure above the recommendation (FTC/Kit),
// every link via AffiliateLink so rel/target stay correct.
export function AffiliateDisclosure() {
  return (
    <p className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
      Disclosure: some links on this page are affiliate links. We may earn a
      commission if you buy through them, at no extra cost to you. We only
      recommend tools we believe are genuinely useful.
    </p>
  );
}
export function AffiliateLink({ href, children, className }) {
  return (
    <a href={href} target="_blank" rel="sponsored nofollow noopener noreferrer" className={className}>
      {children} <span className="text-[10px] uppercase tracking-wide opacity-70">(Paid link)</span>
    </a>
  );
}
