/**
 * Prerender: يبني HTML ثابتًا لكل مسار بعد vite build + vite build --ssr.
 * يحقن المحتوى المُصيَّر في <div id="root"> ويستبدل title/meta/canonical/OG
 * ويكتب sitemap.xml محدثًا. لا يحتاج متصفحًا أو Chromium.
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { ROUTE_PATHS, SEO_ROUTES, SITE_URL, DEFAULT_OG_IMAGE, buildSitemapXml } from "../client/src/data/seo";

const DIST_PUBLIC = path.resolve(process.cwd(), "dist/public");

function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function replaceOnce(html: string, pattern: RegExp, replacement: string, label: string): string {
  if (!pattern.test(html)) {
    console.warn(`تحذير: لم يُعثر على ${label} في القالب`);
    return html;
  }
  return html.replace(pattern, replacement);
}

async function main() {
  const template = fs.readFileSync(path.join(DIST_PUBLIC, "index.html"), "utf8");
  const ssrEntry = path.resolve(process.cwd(), "dist/ssr/entry-server.js");
  const { render } = await import(pathToFileURL(ssrEntry).href);

  const homeJsonLdBlocks = template.match(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g) ?? [];

  for (const routePath of ROUTE_PATHS) {
    const meta = SEO_ROUTES[routePath];
    const canonical = `${SITE_URL}${routePath === "/" ? "/" : routePath}`;
    const ogImage = meta.ogImage ?? DEFAULT_OG_IMAGE;

    let appHtml = "";
    try {
      appHtml = render(routePath);
    } catch (err) {
      console.error(`فشل تصيير المسار ${routePath}:`, err);
      process.exitCode = 1;
      continue;
    }

    let html = template;

    // title
    html = replaceOnce(html, /<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(meta.title)}</title>`, "title");

    // meta description
    html = replaceOnce(
      html,
      /<meta name="description" content="[^"]*" \/>/,
      `<meta name="description" content="${escapeHtml(meta.description)}" />`,
      "meta description"
    );

    // canonical
    html = replaceOnce(
      html,
      /<link rel="canonical" href="[^"]*" \/>/,
      `<link rel="canonical" href="${canonical}" />`,
      "canonical"
    );

    // Open Graph
    html = replaceOnce(html, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${escapeHtml(meta.title)}" />`, "og:title");
    html = replaceOnce(html, /<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${escapeHtml(meta.description)}" />`, "og:description");
    html = replaceOnce(html, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${canonical}" />`, "og:url");
    html = replaceOnce(html, /<meta property="og:image" content="[^"]*" \/>/, `<meta property="og:image" content="${ogImage}" />`, "og:image");

    // Twitter
    html = replaceOnce(html, /<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`, "twitter:title");
    html = replaceOnce(html, /<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`, "twitter:description");
    html = replaceOnce(html, /<meta name="twitter:image" content="[^"]*" \/>/, `<meta name="twitter:image" content="${ogImage}" />`, "twitter:image");

    // JSON-LD: الرئيسية تحتفظ بكتل القالب؛ بقية الصفحات تستبدلها بكتلها
    if (routePath !== "/") {
      html = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, "");
      const blocks = (meta.jsonLd ?? [])
        .map((obj) => `<script type="application/ld+json">${JSON.stringify(obj)}</script>`)
        .join("\n    ");
      html = html.replace("</head>", `    ${blocks}\n  </head>`);
    } else if (homeJsonLdBlocks.length === 0) {
      console.warn("تحذير: لم تُعثر كتل JSON-LD في قالب الرئيسية");
    }

    // حقن المحتوى المُصيَّر (دالة الاستبدال حتى لا تُفسَّر محارف $ داخل المحتوى)
    if (!html.includes('<div id="root"></div>')) {
      console.warn("تحذير: لم يُعثر على root div في القالب");
    } else {
      html = html.replace('<div id="root"></div>', () => `<div id="root">${appHtml}</div>`);
    }

    const outPath = routePath === "/" ? path.join(DIST_PUBLIC, "index.html") : path.join(DIST_PUBLIC, routePath, "index.html");
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, html);
    console.log(`✓ ${routePath} -> ${path.relative(process.cwd(), outPath)} (${appHtml.length} حرفًا من المحتوى)`);
  }

  // صفحة 404 ثابتة بوسم noindex للاستجابات الحقيقية 404 من السيرفر
  let notFoundHtml = template;
  const notFoundAppHtml = render("/404");
  notFoundHtml = replaceOnce(
    notFoundHtml,
    /<title>[\s\S]*?<\/title>/,
    `<title>الصفحة غير موجودة | مقصد الحرمين</title>`,
    "404 title"
  );
  notFoundHtml = replaceOnce(
    notFoundHtml,
    /<meta name="robots" content="[^"]*" \/>/,
    `<meta name="robots" content="noindex, follow" />`,
    "404 robots"
  );
  notFoundHtml = notFoundHtml.replace(/<link rel="canonical" href="[^"]*" \/>/, "");
  notFoundHtml = notFoundHtml.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, "");
  notFoundHtml = notFoundHtml.replace('<div id="root"></div>', () => `<div id="root">${notFoundAppHtml}</div>`);
  fs.writeFileSync(path.join(DIST_PUBLIC, "404.html"), notFoundHtml);
  console.log(`✓ /404 -> dist/public/404.html (${notFoundAppHtml.length} حرفًا)`);

  // sitemap.xml بتاريخ اليوم
  const lastmod = new Date().toISOString().slice(0, 10);
  fs.writeFileSync(path.join(DIST_PUBLIC, "sitemap.xml"), buildSitemapXml(lastmod));
  console.log(`✓ sitemap.xml (${ROUTE_PATHS.length} روابط)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
