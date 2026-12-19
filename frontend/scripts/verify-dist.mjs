// Cheap Batch 1 verification: run after `npm run build`.
// Checks prerendered routes, titles/canonicals, crawl files, and form detection.
import fs from "node:fs";
import path from "node:path";

const dist = path.resolve("dist");
const ORIGIN = "https://niche-pulse.netlify.app";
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

if (failures) { console.error(`\n${failures} verification failure(s)`); process.exit(1); }
console.log("\nAll Batch 1 dist checks passed.");
