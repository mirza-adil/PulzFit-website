// Build-time prerender: renders every route in src/routes.ts to static HTML.
// Runs after `vite build` (client) and `vite build --ssr` (server bundle).
// "/" → dist/index.html, "/compare/x/" → dist/compare/x/index.html.
// Output is still a plain static site; no server is needed at runtime.
import { mkdir, readFile, readdir, writeFile, rm } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";
import { execFileSync } from "node:child_process";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(root, "dist");
const ssrEntry = path.join(root, "dist-ssr", "entry-server.js");

const siteUrl = (process.env.SITE_URL || "https://www.pulzfit.com").replace(/\/+$/, "");

const {
  render,
  routes,
  prerenderRoutes,
  productPrice,
  pricingPlans,
  launch,
  AVAILABILITY_LABEL,
  LAUNCH_STATUS,
  needsCheckout,
  CHECKOUT_URL,
  PUBLIC_EMAIL,
  CONTACT_ENDPOINT,
  ECG_PLAN_ANSWER,
} =
  await import(pathToFileURL(ssrEntry).href);

const fail = (msg) => {
  console.error(`✗ ${msg}`);
  process.exit(1);
};

// Never advertise pre-orders or sales without somewhere to actually buy
if (needsCheckout && !CHECKOUT_URL) {
  fail(
    `LAUNCH_STATUS is "${LAUNCH_STATUS}" but VITE_CHECKOUT_URL is not set. ` +
      `Set the checkout URL or use LAUNCH_STATUS = "waitlist" (src/lib/launch.ts).`
  );
}
// planHref() calls new URL(CHECKOUT_URL) in the browser; catch a bad value here instead
if (CHECKOUT_URL) {
  let ok = false;
  try {
    ok = new URL(CHECKOUT_URL).protocol === "https:";
  } catch {}
  if (!ok) fail(`VITE_CHECKOUT_URL must be an absolute https:// URL, got "${CHECKOUT_URL}".`);
}

// Route metadata checks: catch SEO regressions at build time, not in Search Console
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const routeErrors = [];
const seenPaths = new Set();
for (const r of prerenderRoutes) {
  if (seenPaths.has(r.path)) routeErrors.push(`${r.path}: duplicate path`);
  seenPaths.add(r.path);
  if (!/^\/(.+\/)?$/.test(r.path)) routeErrors.push(`${r.path}: path needs leading and trailing slash`);
  if (!ISO_DATE.test(r.updated)) routeErrors.push(`${r.path}: updated "${r.updated}" is not YYYY-MM-DD`);
  if (r.noindex) continue;
  if (r.title.length > 60) routeErrors.push(`${r.path}: title is ${r.title.length} chars (max 60)`);
  if (r.description.length > 160) routeErrors.push(`${r.path}: description is ${r.description.length} chars (max 160)`);
  if (!r.socialDescription) routeErrors.push(`${r.path}: socialDescription missing (og/twitter line, max 110)`);
  else if (r.socialDescription.length > 110) routeErrors.push(`${r.path}: socialDescription is ${r.socialDescription.length} chars (max 110)`);
  else if (r.socialDescription === r.description) routeErrors.push(`${r.path}: socialDescription must differ from the meta description`);
}
if (routeErrors.length) fail(`Route metadata problems:\n  ${routeErrors.join("\n  ")}`);

const template = await readFile(path.join(distDir, "index.html"), "utf8");

/**
 * Publishing guard. Placeholders are fine in source (components hide unfilled fields,
 * JSON-LD drops them, unpublished pages are noindex), but a TODO_ token must never be
 * published. Production builds (NODE_ENV=production, i.e. `npm run build`) fail if one
 * appears in the HTML or JSON-LD of an indexable page, or in llms.txt; `npm run build:dev`
 * only warns. STRICT_TODOS=1/0 overrides either way. noindex pages may keep TODOs.
 */
const strictTodos =
  process.env.STRICT_TODOS !== undefined
    ? process.env.STRICT_TODOS === "1"
    : process.env.NODE_ENV === "production";
const todos = new Map();
const collectTodos = (file, text) => {
  const visible = text.replace(/<!--[\s\S]*?-->/g, "");
  for (const [token] of visible.matchAll(/TODO_[A-Z0-9_]+/g)) {
    if (!todos.has(token)) todos.set(token, new Set());
    todos.get(token).add(file);
  }
};

const escapeAttr = (v) =>
  v.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

for (const route of prerenderRoutes) {
  const pageUrl = `${siteUrl}${route.path}`;
  const jsonLd = route.jsonLd
    ? `<script type="application/ld+json">${JSON.stringify(route.jsonLd(siteUrl)).replace(
        /</g,
        "\\u003c"
      )}</script>`
    : "";

  // noindex pages (the 404) get no canonical: it would point at a URL that isn't the page
  const page = route.noindex
    ? template.replace(/\s*<link rel="canonical"[^>]*>/, "")
    : template;

  // Function replacers: a plain string replacement would treat "$&", "$'" or "$$" in
  // page content (prices, copy) as substitution patterns and corrupt the HTML.
  const tokens = {
    "<!--app-html-->": render(route.path),
    "<!--seo-jsonld-->": jsonLd,
    "<!--robots-->": route.noindex ? '<meta name="robots" content="noindex, follow" />' : "",
    __SITE_TITLE__: escapeAttr(route.title),
    __SITE_DESCRIPTION__: escapeAttr(route.description),
    __SOCIAL_DESCRIPTION__: escapeAttr(route.socialDescription ?? route.description),
    __OG_TYPE__: route.ogType,
    __PAGE_URL__: pageUrl,
    __SITE_URL__: siteUrl,
  };
  const html = page.replace(
    /<!--app-html-->|<!--seo-jsonld-->|<!--robots-->|__(?:SITE_TITLE|SITE_DESCRIPTION|SOCIAL_DESCRIPTION|OG_TYPE|PAGE_URL|SITE_URL)__/g,
    (token) => tokens[token]
  );

  const outPath = route.outFile
    ? path.join(distDir, route.outFile)
    : path.join(distDir, route.path, "index.html");
  await mkdir(path.dirname(outPath), { recursive: true });
  await writeFile(outPath, html);
  if (!route.noindex) collectTodos(path.relative(distDir, outPath), html);
  console.log(`✓ prerendered ${route.path} (${(html.length / 1024).toFixed(1)} kB)`);
}

await writeFile(
  path.join(distDir, "robots.txt"),
  // AI search crawlers get explicit groups: a crawler that matches its own group ignores "*",
  // so each needs its own Allow. (Training crawlers like GPTBot fall under "*".)
  [
    "User-agent: *\nAllow: /",
    ...["OAI-SearchBot", "Claude-SearchBot", "PerplexityBot"].map((bot) => `User-agent: ${bot}\nAllow: /`),
    `Sitemap: ${siteUrl}/sitemap.xml`,
  ].join("\n\n") + "\n"
);

await writeFile(
  path.join(distDir, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .filter((r) => !r.noindex)
  .map((r) => `  <url><loc>${siteUrl}${r.path}</loc><lastmod>${r.updated}</lastmod></url>`)
  .join("\n")}
</urlset>
`
);

const home = routes.find((r) => r.path === "/");

const indexable = routes.filter((r) => !r.noindex);
/** Feature guides live at /features/<slug>/ (the hub itself is /features/). */
const isGuide = (r) => /^\/features\/[^/]+\/$/.test(r.path);

// Plain-text summary for AI assistants (https://llmstxt.org). Optional; ignored by Google.
await writeFile(
  path.join(distDir, "llms.txt"),
  `# PulzFit

> ${home.description}

PulzFit is a screenless AI health bracelet. It is a wellness device, not a medical device.

## Key facts
- Sensors: single-lead ECG, heart rate, HRV, SpO₂, skin temperature, cuffless blood-pressure estimates
- Sleep stages (light, deep, REM) with a nightly Sleep Score
- Battery: 12-15 days; water resistant to 100 m (10 ATM); 120+ sport modes
- Works with iOS 15+ and Android 9+ over Bluetooth 5.2
- Bracelet price: €${productPrice}
${pricingPlans.map((p) => `- ${p.name} plan: ${p.price ? `€${p.price} ${p.period}` : p.period}. ${p.tagline}`).join("\n")}
- ECG and plans: ${ECG_PLAN_ANSWER}
- Status: ${AVAILABILITY_LABEL}

## Pages
${indexable
  .filter((r) => !isGuide(r))
  .map((r) => `- [${r.title}](${siteUrl}${r.path}): ${r.description}`)
  .join("\n")}

## Feature guides
${indexable
  .filter(isGuide)
  .map((r) => `- [${r.title}](${siteUrl}${r.path}): ${r.description}`)
  .join("\n")}
`
);

collectTodos("llms.txt", await readFile(path.join(distDir, "llms.txt"), "utf8"));

await rm(path.join(root, "dist-ssr"), { recursive: true, force: true });

// Stale-date check: a page's source files changed (in git) after its `updated` date.
// Warning only; skipped when git or the history isn't available (e.g. shallow CI clones).
const gitDate = (files) => {
  try {
    const opts = { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] };
    // Uncommitted edits count as today
    if (execFileSync("git", ["status", "--porcelain", "--", ...files], opts).trim()) {
      return new Date().toISOString().slice(0, 10);
    }
    return execFileSync("git", ["log", "-1", "--format=%cs", "--", ...files], opts).trim() || null;
  } catch {
    return null;
  }
};
const stale = routes
  .filter((r) => !r.noindex && r.sources?.length)
  .map((r) => ({ r, changed: gitDate(r.sources) }))
  .filter(({ r, changed }) => changed && changed > r.updated);
if (stale.length) {
  console.warn("\n⚠ Pages edited after their `updated` date (sitemap lastmod). Bump it in src/routes.ts if the change was meaningful:");
  for (const { r, changed } of stale) console.warn(`  ${r.path}  updated ${r.updated}, files changed ${changed}`);
}

// Every placeholder still in the source, published or not, as a to-do list (warning only)
const srcTodos = new Map();
for (const entry of await readdir(path.join(root, "src"), { recursive: true })) {
  if (!/\.(ts|tsx)$/.test(entry)) continue;
  const text = await readFile(path.join(root, "src", entry), "utf8");
  for (const [token] of text.matchAll(/TODO_[A-Z0-9_]+/g)) {
    if (!srcTodos.has(token)) srcTodos.set(token, new Set());
    srcTodos.get(token).add(`src/${entry}`);
  }
}
const unpublished = [...srcTodos].filter(([t]) => !todos.has(t)).sort(([a], [b]) => a.localeCompare(b));
if (unpublished.length) {
  console.warn(`\n⚠ ${unpublished.length} placeholders not published yet (hidden, noindex or left out of JSON-LD). Fill when ready:`);
  for (const [token, files] of unpublished) console.warn(`  ${token}  (${[...files].join(", ")})`);
}

const problems = [];
if (todos.size) {
  problems.push(`${todos.size} TODO_ placeholders would be published on indexable pages / llms.txt:`);
  for (const [token, files] of [...todos].sort()) problems.push(`  ${token}  (${[...files].join(", ")})`);
}
// The waitlist form needs somewhere to send sign-ups: an endpoint, or a real email for mailto
if (!CONTACT_ENDPOINT && !PUBLIC_EMAIL) {
  problems.push("The waitlist form has nowhere to send sign-ups: set VITE_CONTACT_ENDPOINT, or a real CONTACT_EMAIL (src/lib/config.ts).");
}
if (problems.length) {
  const log = strictTodos ? console.error : console.warn;
  log(`\n${strictTodos ? "✗" : "⚠"} ${problems.join("\n")}`);
  if (strictTodos) {
    log("Production build: failing. Use `npm run build:dev` (or STRICT_TODOS=0) to build anyway.");
    process.exit(1);
  }
}

console.log(`✓ ${prerenderRoutes.length} pages (incl. 404), sitemap, robots.txt and llms.txt for ${siteUrl}`);
