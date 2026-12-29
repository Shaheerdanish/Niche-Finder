// Cheap Batch 1 + rename + Batch 2 verification: run after `npm run build`.
// Checks prerendered routes, titles/canonicals, crawl files, form detection,
// and that the old brand survives only in allowlisted internal identifiers
// (the niche-pulse.netlify.app origin, the legacy Netlify form name, and
// legacy localStorage keys kept for user-data continuity).
import fs from "node:fs";
import path from "node:path";

const dist = path.resolve("dist");
const ORIGIN = "https://niche-pulse.netlify.app";
const BRAND = "UntappedRPM";
const TAGLINE = "Free High-RPM Niche Finder for Tier-1 Markets";
const HOME_TITLE = "UntappedRPM \u2014 Free High-RPM Niche Finder (US, UK, CA, EU)";
let failures = 0;
const fail = (msg) => { failures++; console.error("FAIL:", msg); };
const ok = (msg) => console.log("ok:", msg);

const ROUTES = [
  "/", "/discover", "/reports", "/website-rpm-calculator", "/compare",
  "/methodology", "/about", "/pricing", "/privacy-policy",
  "/terms-of-service", "/disclaimer", "/data-sources", "/contact",
  "/countries/us", "/countries/uk", "/countries/ca", "/countries/de",
  "/countries/fr", "/countries/nl", "/countries/es",
  "/niches/uk-freelance-tax-calculator",
  "/niches/us-insurance-deductible-calculator",
  "/niches/ca-mortgage-land-transfer-calculator",
  "/niches/de-b2b-saas-vat-invoice-generator",
  "/niches/us-llc-formation-cost-estimator",
  "/niches/eu-remote-work-tax-comparison",
];

for (const route of ROUTES) {
  const file = route === "/"
    ? path.join(dist, "index.html")
    : path.join(dist, route.slice(1), "index.html");
  if (!fs.existsSync(file)) { fail(`missing prerender ${route}`); continue; }
  const html = fs.readFileSync(file, "utf-8");
  if (!/<title>[^<]{5,}<\/title>/.test(html)) fail(`no title ${route}`);
  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || "";
  if (!title.includes(BRAND)) fail(`title missing ${BRAND} on ${route}: ${title}`);
  if (/404 - Page Not Found/.test(html)) fail(`404 title on ${route}`);
  const canonical = `${ORIGIN}${route === "/" ? "/" : route}`;
  if (!html.includes(`rel="canonical" href="${canonical}"`))
    fail(`canonical mismatch ${route} (want ${canonical})`);
  if (!/<h1[ >]/.test(html)) fail(`no h1 ${route}`);
}
ok(`${ROUTES.length} indexable routes checked`);

// Watchlist prerendered but noindex; 404 exists and is noindex.
const watch = path.join(dist, "watchlist", "index.html");
if (!fs.existsSync(watch)) fail("missing watchlist prerender");
else if (!/noindex/.test(fs.readFileSync(watch, "utf-8"))) fail("watchlist not noindex");
const nf = path.join(dist, "404.html");
if (!fs.existsSync(nf)) fail("missing 404.html");
else if (!/noindex/.test(fs.readFileSync(nf, "utf-8"))) fail("404.html not noindex");

// Crawl files.
for (const f of ["robots.txt", "sitemap.xml", "llms.txt", "ads.txt"]) {
  if (!fs.existsSync(path.join(dist, f))) fail(`missing ${f}`);
}
const robots = fs.readFileSync(path.join(dist, "robots.txt"), "utf-8");
for (const bot of ["Googlebot", "Bingbot", "OAI-SearchBot", "Claude-SearchBot", "PerplexityBot"])
  if (!robots.includes(bot)) fail(`robots.txt missing ${bot}`);
if (!robots.includes(`Sitemap: ${ORIGIN}/sitemap.xml`)) fail("robots.txt missing sitemap line");
if (!robots.includes(`# ${BRAND} robots.txt`)) fail("robots.txt missing UntappedRPM brand comment");
const llms = fs.readFileSync(path.join(dist, "llms.txt"), "utf-8");
if (!llms.startsWith(`# ${BRAND}`)) fail("llms.txt does not start with # UntappedRPM");
if (!llms.includes(TAGLINE)) fail("llms.txt missing tagline");

const sitemap = fs.readFileSync(path.join(dist, "sitemap.xml"), "utf-8");
if (sitemap.includes("/watchlist")) fail("sitemap contains watchlist");
if (!sitemap.includes("<lastmod>2026-12-19</lastmod>")) fail("sitemap missing lastmod 2026-12-19");
for (const route of ROUTES) {
  const loc = `${ORIGIN}${route === "/" ? "/" : route}`;
  if (!sitemap.includes(`<loc>${loc}</loc>`)) fail(`sitemap missing ${route}`);
}

// IndexNow key file: a .txt at root whose name (sans .txt) equals its content.
const keyFiles = fs.readdirSync(dist).filter(
  (f) => /^[a-f0-9]{32,}\.txt$/.test(f)
);
if (keyFiles.length !== 1) fail(`expected 1 IndexNow key file, found ${keyFiles.length}`);
else {
  const key = keyFiles[0].replace(/\.txt$/, "");
  const body = fs.readFileSync(path.join(dist, keyFiles[0]), "utf-8").trim();
  if (body !== key) fail("IndexNow key file content != filename");
  else ok(`IndexNow key file ${keyFiles[0]}`);
}

// Netlify Forms detection + no suspect GA id anywhere in dist html/js.
const home = fs.readFileSync(path.join(dist, "index.html"), "utf-8");
for (const form of ["nichepulse-email", "pro-waitlist"])
  if (!home.includes(`name="${form}"`)) fail(`hidden Netlify form missing: ${form}`);
const suspect = "G-31e275b71900f7fc";
const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]);
for (const file of walk(dist)) {
  if (/\.(html|js)$/.test(file) && fs.readFileSync(file, "utf-8").includes(suspect))
    fail(`suspect GA id present in ${path.relative(dist, file)}`);
}
ok("GA suspect id + Netlify form checks done");

// UntappedRPM rename: exact homepage title, brand/tagline in meta + schema,
// GA4 id unchanged, and no user-visible old brand anywhere in dist text.
if (!home.includes(`<title>${HOME_TITLE}</title>`))
  fail(`homepage title is not exactly: ${HOME_TITLE}`);
if (!home.includes(`property="og:site_name" content="${BRAND}"`))
  fail("og:site_name is not UntappedRPM");
if (!home.includes(TAGLINE)) fail("homepage missing tagline");
if (!home.includes(`"name": "${BRAND}"`) && !home.includes(`"name":"${BRAND}"`))
  fail("homepage schema missing UntappedRPM name");
const ALLOWED_OLD = [
  "niche-pulse.netlify.app", // canonical/sitemap/OG origin until domain purchase
  "nichepulse-email", // legacy internal Netlify form name (continuity)
  "nichepulse_watchlist_v1", // legacy localStorage key (saved user data)
  "nichepulse_history_v1", // legacy localStorage key (saved user data)
];
let gaFound = false;
for (const file of walk(dist)) {
  if (!/\.(html|js|txt|xml)$/.test(file)) continue;
  let text = fs.readFileSync(file, "utf-8");
  if (text.includes("G-P7EMQD2DYG")) gaFound = true;
  for (const allowed of ALLOWED_OLD) text = text.split(allowed).join("");
  if (/niche[-_ ]?pulse/i.test(text))
    fail(`old brand remains in ${path.relative(dist, file)}`);
  if (/Untapped(?!RPM)/.test(text))
    fail(`standalone "Untapped" (not UntappedRPM) in ${path.relative(dist, file)}`);
}
if (!gaFound) fail("GA4 id G-P7EMQD2DYG not found in dist");
ok("UntappedRPM brand + old-brand allowlist + GA4 checks done");

// Batch 2: versioned OG cover + alt text, square schema logo, favicon set,
// manifest, theme-color, GA4 conversion events, meta honesty.
for (const needle of [
  `property="og:image" content="${ORIGIN}/og-cover-v2.png"`,
  `name="twitter:image" content="${ORIGIN}/og-cover-v2.png"`,
  `property="og:image:alt"`,
  `name="twitter:image:alt"`,
  `"logo": "${ORIGIN}/logo.png"`,
  `name="theme-color" content="#071426"`,
  `rel="manifest" href="/manifest.webmanifest"`,
  `rel="apple-touch-icon"`,
])
  if (!home.includes(needle)) fail(`homepage missing Batch 2 head item: ${needle}`);
if (home.includes("/og-cover.png")) fail("homepage still references unversioned og-cover.png");
const report = fs.readFileSync(
  path.join(dist, "niches/uk-freelance-tax-calculator/index.html"), "utf-8");
if (!report.includes(`${ORIGIN}/og-cover-v2.png`)) fail("report route missing og-cover-v2");
if (!report.includes(`"url":"${ORIGIN}/logo.png"`)) fail("report publisher logo is not /logo.png");
for (const f of ["og-cover-v2.png", "logo.png", "favicon.ico", "favicon.svg",
  "favicon-16x16.png", "favicon-32x32.png", "apple-touch-icon.png",
  "icon-192.png", "icon-512.png", "manifest.webmanifest"])
  if (!fs.existsSync(path.join(dist, f))) fail(`missing Batch 2 asset ${f}`);
try {
  const manifest = JSON.parse(fs.readFileSync(path.join(dist, "manifest.webmanifest"), "utf-8"));
  if (manifest.name !== BRAND || manifest.short_name !== BRAND)
    fail("manifest name/short_name is not UntappedRPM");
  if (!Array.isArray(manifest.icons) || manifest.icons.length < 2)
    fail("manifest icons missing");
} catch { fail("manifest.webmanifest is not valid JSON"); }
const jsBundle = walk(dist).filter((f) => f.endsWith(".js"))
  .map((f) => fs.readFileSync(f, "utf-8")).join("\n");
for (const ev of ["generate_lead", "waitlist_join", "pricing_view",
  "calculator_start", "calculator_complete", "niche_report_view",
  "compare_add", "cta_click"])
  if (!jsBundle.includes(ev)) fail(`GA4 event missing from bundle: ${ev}`);
for (const file of walk(dist)) {
  if (!/\.(html|js|txt|xml)$/.test(file)) continue;
  const text = fs.readFileSync(file, "utf-8");
  if (/low-competition/i.test(text))
    fail(`meta honesty: "low-competition" claim remains in ${path.relative(dist, file)}`);
  if (/simulate realistic revenue/i.test(text))
    fail(`meta honesty: "realistic revenue" claim remains in ${path.relative(dist, file)}`);
}
ok("Batch 2 OG/logo/favicon/manifest/GA4-event/honesty checks done");

if (failures) { console.error(`\n${failures} verification failure(s)`); process.exit(1); }
console.log("\nAll Batch 1 + rename + Batch 2 dist checks passed.");
