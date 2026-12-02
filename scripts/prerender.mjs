// Build-time prerender: renders every route in src/routes.ts to static HTML.
// Runs after `vite build` (client) and `vite build --ssr` (server bundle).
// "/" → dist/index.html, "/compare/x/" → dist/compare/x/index.html.
// Output is still a plain static site; no server is needed at runtime.
import { mkdir, readFile, writeFile, rm } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(root, "dist");
const ssrEntry = path.join(root, "dist-ssr", "entry-server.js");

const siteUrl = (process.env.SITE_URL || "https://www.pulzfit.com").replace(/\/+$/, "");

const { render, routes, prerenderRoutes, productPrice, pricingPlans, launch, LAUNCH_STATUS, needsCheckout, CHECKOUT_URL } =
  await import(pathToFileURL(ssrEntry).href);

// Never advertise pre-orders or sales without somewhere to actually buy
if (needsCheckout && !CHECKOUT_URL) {
  console.error(
    `✗ LAUNCH_STATUS is "${LAUNCH_STATUS}" but VITE_CHECKOUT_URL is not set. ` +
      `Set the checkout URL or use LAUNCH_STATUS = "waitlist" (src/lib/launch.ts).`
  );
  process.exit(1);
}

const template = await readFile(path.join(distDir, "index.html"), "utf8");

/**
 * TODO_ placeholders found in generated files, reported at the end of the build.
 * Production builds (NODE_ENV=production, i.e. `npm run build`) fail on any;
 * `npm run build:dev` only warns. STRICT_TODOS=1/0 overrides either way.
 * noindex pages (unpublished guides, 404) and HTML comments are not checked.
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

  const html = page
    .replace("<!--app-html-->", render(route.path))
    .replaceAll("__SITE_TITLE__", escapeAttr(route.title))
    .replaceAll("__SITE_DESCRIPTION__", escapeAttr(route.description))
    .replaceAll("__OG_TYPE__", route.ogType)
    .replaceAll("__PAGE_URL__", pageUrl)
    .replace("<!--seo-jsonld-->", jsonLd)
    .replace("<!--robots-->", route.noindex ? '<meta name="robots" content="noindex, follow" />' : "")
    .replaceAll("__SITE_URL__", siteUrl);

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
  `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`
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
- Status: ${launch.badge}

## Pages
${routes
  .filter((r) => !r.noindex)
  .map((r) => `- [${r.title}](${siteUrl}${r.path}): ${r.description}`)
  .join("\n")}
`
);

collectTodos("llms.txt", await readFile(path.join(distDir, "llms.txt"), "utf8"));

await rm(path.join(root, "dist-ssr"), { recursive: true, force: true });

if (todos.size) {
  const log = strictTodos ? console.error : console.warn;
  log(`\n${strictTodos ? "✗" : "⚠"} ${todos.size} TODO_ placeholders on indexable pages / llms.txt. Fill them before deploying:`);
  for (const [token, files] of [...todos].sort()) {
    log(`  ${token}  (${[...files].join(", ")})`);
  }
  if (strictTodos) {
    log("Production build: failing. Use `npm run build:dev` (or STRICT_TODOS=0) to build anyway.");
    process.exit(1);
  }
}

console.log(`✓ ${prerenderRoutes.length} pages (incl. 404), sitemap, robots.txt and llms.txt for ${siteUrl}`);
