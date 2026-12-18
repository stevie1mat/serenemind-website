import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const OUT = join(import.meta.dirname, "..", process.env.SEO_EXPORT_DIR || "out");

function readOut(path: string): string {
  return readFileSync(join(OUT, path), "utf8");
}

function htmlFiles(dir = OUT, prefix = ""): string[] {
  const results: string[] = [];
  for (const name of readdirSync(dir, { withFileTypes: true })) {
    if (name.isDirectory()) {
      if (name.name.startsWith("_")) continue;
      results.push(...htmlFiles(join(dir, name.name), prefix ? `${prefix}/${name.name}` : name.name));
    } else if (name.name.endsWith(".html") && name.name !== "404.html" && !name.name.startsWith("_")) {
      results.push(prefix ? `${prefix}/${name.name}` : name.name);
    }
  }
  return results;
}

function metaContent(html: string, attr: "name" | "property", key: string): string | null {
  const pattern = new RegExp(`<meta ${attr}="${key}" content="([^"]*)"`, "i");
  return html.match(pattern)?.[1] ?? null;
}

function jsonLdBlocks(html: string): Record<string, unknown>[] {
  const blocks: Record<string, unknown>[] = [];
  for (const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    blocks.push(JSON.parse(match[1]) as Record<string, unknown>);
  }
  return blocks;
}

test("static export contains all public and private pages", () => {
  assert.ok(existsSync(OUT), "run npm run build before this test");
  const required = [
    "index.html",
    "app.html",
    "app/check-in.html",
    "app/journal.html",
    "app/backup.html",
    "app/progress.html",
    "app/community.html",
    "app/renne.html",
    "cbt.html",
    "cbt/free-online-cbt-tools.html",
    "cbt/cbt-exercises-without-signup.html",
    "cbt/online-thought-records.html",
    "cbt/thinking-traps.html",
    "cbt/fear-ladders-and-behavioural-experiments.html",
    "cbt/private-mood-tracking.html",
    "cbt/cbt-journaling.html",
    "cbt/womens-wellbeing-and-cbt.html",
    "articles.html",
    "articles/daily-mood-check-in-for-women.html",
    "articles/pms-anxiety-overwhelm-journal.html",
    "about.html",
    "tools.html",
    "privacy.html",
    "terms.html",
    "account.html",
    "delete-account.html",
    "sitemap.xml",
    "robots.txt",
    "opengraph-image",
    "twitter-image",
  ];
  for (const file of required) {
    assert.ok(existsSync(join(OUT, file)), `missing exported file ${file}`);
  }
});

test("sitemap includes public guides and excludes private screens", () => {
  const sitemap = readOut("sitemap.xml");
  for (const path of [
    "/cbt",
    "/cbt/free-online-cbt-tools",
    "/cbt/cbt-exercises-without-signup",
    "/cbt/online-thought-records",
    "/cbt/thinking-traps",
    "/cbt/fear-ladders-and-behavioural-experiments",
    "/cbt/private-mood-tracking",
    "/cbt/cbt-journaling",
    "/cbt/womens-wellbeing-and-cbt",
    "/app/check-in",
    "/app/journal",
    "/tools/job-rejection-reset",
    "/articles/cbt-for-anxiety-step-by-step",
    "/privacy",
    "/terms",
  ]) {
    assert.ok(sitemap.includes(`https://serenemindcbt.com${path}<`), `sitemap should include ${path}`);
  }
  for (const path of [
    "/app/progress",
    "/app/backup",
    "/app/community",
    "/app/renne",
    "/account",
    "/delete-account",
  ]) {
    assert.ok(!sitemap.includes(path), `sitemap must exclude ${path}`);
  }
  // Real edits update lastmod while original publication dates remain intact.
  assert.ok(sitemap.includes("<lastmod>2026-12-18T12:00:00.000Z</lastmod>"));
  assert.ok(readOut("articles/cbt-for-anxiety-step-by-step.html").includes("2026-02-17T08:00:00.000Z"));
});

test("robots.txt disallows private screens and API routes", () => {
  const robots = readOut("robots.txt");
  for (const path of ["/app/progress", "/app/backup", "/app/community", "/app/renne", "/account", "/delete-account", "/api/"]) {
    assert.ok(robots.includes(`Disallow: ${path}`), `robots should disallow ${path}`);
  }
  assert.ok(robots.includes("Sitemap: https://serenemindcbt.com/sitemap.xml"));
});

test("private screens are noindex and public pages are indexable", () => {
  for (const file of [
    "app/progress.html",
    "app/backup.html",
    "app/community.html",
    "app/renne.html",
    "account.html",
    "delete-account.html",
  ]) {
    const robots = metaContent(readOut(file), "name", "robots");
    assert.ok(robots?.includes("noindex"), `${file} should be noindex, got ${robots}`);
  }
  for (const file of ["index.html", "app.html", "app/check-in.html", "cbt.html", "cbt/thinking-traps.html", "privacy.html", "tools.html"]) {
    const robots = metaContent(readOut(file), "name", "robots");
    assert.ok(robots?.includes("index"), `${file} should be indexable, got ${robots}`);
  }
});

test("public pages have unique titles, descriptions and canonicals", () => {
  const files = htmlFiles().filter(
    (file) =>
      !/^(account|delete-account|app\/(progress|backup|community|renne))\.html$/.test(file) &&
      file !== "404.html"
  );
  const titles = new Map<string, string>();
  const descriptions = new Map<string, string>();
  for (const file of files) {
    const html = readOut(file);
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
    const description = metaContent(html, "name", "description");
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    assert.ok(title, `${file} missing title`);
    assert.ok(description && description.length > 40, `${file} missing description`);
    assert.ok(canonical?.startsWith("https://serenemindcbt.com"), `${file} missing canonical`);
    assert.ok(!titles.has(title), `duplicate title "${title}" in ${file} and ${titles.get(title)}`);
    assert.ok(!descriptions.has(description), `duplicate description in ${file} and ${descriptions.get(description)}`);
    titles.set(title, file);
    descriptions.set(description, file);
  }
  assert.ok(files.length >= 50, `expected many public pages, found ${files.length}`);
});

test("structured data is valid JSON and matches visible content", () => {
  const home = readOut("index.html");
  const homeBlocks = jsonLdBlocks(home);
  const appSchema = homeBlocks.find((block) => block["@type"] === "WebApplication");
  const faqSchema = homeBlocks.find((block) => block["@type"] === "FAQPage");
  assert.ok(appSchema, "home should include WebApplication schema");
  assert.ok(faqSchema, "home should include FAQPage schema");
  assert.equal((appSchema.offers as { price?: string }).price, "0");
  assert.ok(home.includes("Find your starting point"));
  assert.ok(home.includes("CBT designed for women"));
  assert.ok(home.includes("Backup &amp; restore"));
  assert.ok(!home.includes("Women CBT Anxiety Relief with AI Guidance"));

  const guide = readOut("cbt/thinking-traps.html");
  const guideBlocks = jsonLdBlocks(guide);
  assert.ok(guideBlocks.some((block) => block["@type"] === "Article"));
  assert.ok(guideBlocks.some((block) => block["@type"] === "BreadcrumbList"));
  assert.ok(guideBlocks.some((block) => block["@type"] === "FAQPage"));
  assert.ok(guide.includes("Sources and further reading"));
  assert.ok(guide.includes("does not diagnose"));

  const tool = readOut("tools/job-rejection-reset.html");
  const toolBlocks = jsonLdBlocks(tool);
  assert.ok(toolBlocks.some((block) => block["@type"] === "BreadcrumbList"));
  assert.ok(toolBlocks.some((block) => block["@type"] === "FAQPage"));
  assert.ok(tool.includes("Nothing you type is uploaded"));

  const article = readOut("articles/cbt-for-anxiety-step-by-step.html");
  const articleBlocks = jsonLdBlocks(article);
  assert.ok(articleBlocks.some((block) => block["@type"] === "Article"));
  assert.ok(article.includes("2026") || article.includes("February 17, 2026"));
});

test("landing page includes privacy, backup, tools, women's wellness, limits and FAQ sections", () => {
  const home = readOut("index.html");
  for (const text of [
    "Your progress", "stays yours.", "Support for women.", "Through every season.",
    "Backup &amp; restore", "Do I need an account?", "replacement for professional care",
    "CBT designed for women", "Period health,", "without the guesswork.",

  ]) {
    assert.ok(home.includes(text), `landing page should include "${text}"`);
  }
  assert.ok(!/we collect nothing/i.test(home));
  assert.ok(!/nothing ever leaves your device/i.test(home));
  assert.ok(!/testimonial/i.test(home));
});

test("privacy policy covers local storage, backups, hosting logs, AI and community", () => {
  const privacy = readOut("privacy.html");
  for (const text of [
    "Personal progress stays in this browser",
    "Encrypted backups are created and restored locally",
    "Hosting requests and technical data",
    "Optional AI companion",
    "Support Circle community (not enabled yet)",
    "We cannot recover a forgotten backup password",
    "We do not use advertising trackers",
  ]) {
    assert.ok(privacy.includes(text), `privacy page should include "${text}"`);
  }
  assert.ok(!/we collect nothing/i.test(privacy));
});


test("landing reference fixes are rendered without changing its main headline",()=>{
 const home=readOut('index.html');
 assert.match(home,/A calmer mind/);
 assert.match(home,/Work towards a calmer mind with one small step/);
 assert.match(home,/rel="apple-touch-icon"/);
 assert.ok(home.includes('href="/app/cycle"'));
 assert.ok(home.includes('id="period-health"'));
 assert.ok(home.includes('A thought journal, in practice'));
 assert.ok(!home.includes('More guidance on using the tools'));
 assert.ok(home.includes('href="/period-health"'));
 assert.ok(home.includes('href="/content-library"'));
 assert.ok(home.includes('https://www.nhs.uk/every-mind-matters/mental-wellbeing-tips/self-help-cbt-techniques/'));
 assert.ok(!home.includes('/app?category='));
});
