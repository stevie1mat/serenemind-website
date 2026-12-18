import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = join(import.meta.dirname, "..");

function walk(dir: string, extensions: string[]): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const stat = statSync(full);
    if (stat.isDirectory()) out.push(...walk(full, extensions));
    else if (extensions.some((ext) => name.endsWith(ext))) out.push(full);
  }
  return out;
}

function read(path: string): string {
  return readFileSync(path, "utf8");
}

test("local storage and backup modules make no network requests", () => {
  const files = walk(join(ROOT, "lib/local"), [".ts"]);
  assert.ok(files.length >= 3);
  for (const file of files) {
    const source = read(file);
    assert.ok(!/\bfetch\s*\(/.test(source), `${relative(ROOT, file)} must not call fetch`);
    assert.ok(!/XMLHttpRequest|sendBeacon|WebSocket/.test(source), `${relative(ROOT, file)} must not send data`);
  }
});

test("personal tool components do not upload progress", () => {
  const toolFiles = [
    "components/webapp/LocalProgressProvider.tsx",
    "components/webapp/CheckInTool.tsx",
    "components/webapp/JournalTool.tsx",
    "components/webapp/CopingCardsTool.tsx",
    "components/webapp/ActionTools.tsx",
    "components/webapp/CareTools.tsx",
    "components/webapp/WomenTools.tsx",
    "components/webapp/ProgressCenter.tsx",
    "components/webapp/BackupCenter.tsx",
    "components/webapp/Workspace.tsx",
    "components/webapp/ui.tsx",
  ];
  for (const file of toolFiles) {
    const source = read(join(ROOT, file));
    assert.ok(!/\bfetch\s*\(/.test(source), `${file} must not call fetch`);
    assert.ok(!/XMLHttpRequest|sendBeacon|WebSocket/.test(source), `${file} must not send data`);
  }
});

test("optional AI sends only to /api/renne and requires explicit consent", () => {
  const source = read(join(ROOT, "components/webapp/CalmTools.tsx"));
  const fetches = [...source.matchAll(/fetch\s*\(\s*([^,)]+)/g)].map((match) => match[1]);
  assert.ok(fetches.length > 0, "expected Renne fetch call");
  for (const target of fetches) {
    assert.match(target, /\/api\/renne/);
  }
  assert.match(source, /consent/i);
  assert.match(source, /last 8 messages/i);
  assert.ok(!/localStorage|indexedDB|recordsFor|useProgress/.test(source.split("export function RenneTool")[1] ?? ""));
});

test("worker has no personal progress upload API and gates community", () => {
  const worker = read(join(ROOT, "worker/index.ts"));
  assert.ok(!/\/api\/account/.test(worker), "account progress routes must be removed");
  assert.ok(!/from '\.\/records'/.test(worker), "records upload module must not be imported");
  assert.match(worker, /COMMUNITY_ENABLED/);
  assert.match(worker, /communityEnabled/);
  assert.match(worker, /\/api\/renne/);
  const wrangler = read(join(ROOT, "wrangler.jsonc"));
  assert.match(wrangler, /"COMMUNITY_ENABLED":\s*"false"/);
});

test("no advertising trackers, session replay or content analytics are present", () => {
  const files = [
    ...walk(join(ROOT, "app"), [".ts", ".tsx"]),
    ...walk(join(ROOT, "components"), [".ts", ".tsx"]),
    ...walk(join(ROOT, "lib"), [".ts", ".tsx"]),
  ];
  const banned = [
    /googletagmanager/i,
    /google-analytics/i,
    /gtag\s*\(/,
    /mixpanel/i,
    /hotjar/i,
    /clarity\.ms/i,
    /facebook\.net\/.*fbevents/i,
    /posthog/i,
    /fullstory/i,
    /logrocket/i,
    /sessioncam/i,
  ];
  for (const file of files) {
    const source = read(file);
    for (const pattern of banned) {
      assert.ok(!pattern.test(source), `${relative(ROOT, file)} matches banned tracker pattern ${pattern}`);
    }
  }
});

test("private tools are marked noindex and excluded from the sitemap", () => {
  const toolPage = read(join(ROOT, "app/app/[tool]/page.tsx"));
  assert.match(toolPage, /tool\.indexable/);
  assert.match(toolPage, /index:\s*false/);
  const sitemap = read(join(ROOT, "app/sitemap.ts"));
  assert.match(sitemap, /tool\.indexable/);
  assert.ok(!/\/app\/progress|\/app\/backup|\/app\/community|\/app\/renne/.test(sitemap));
  const robots = read(join(ROOT, "app/robots.ts"));
  for (const path of ["/app/progress", "/app/backup", "/app/community", "/app/renne", "/account", "/delete-account", "/api/"]) {
    assert.ok(robots.includes(path), `robots.ts should disallow ${path}`);
  }
});

test("landing page avoids absolute privacy claims and unsupported social proof", () => {
  const landing = read(join(ROOT, "app/page.tsx"));
  const faq = read(join(ROOT, "lib/faq.ts"));
  const combined = `${landing}\n${faq}`;
  assert.ok(!/we collect nothing/i.test(combined));
  assert.ok(!/nothing ever leaves your device/i.test(combined));
  assert.ok(!/testimonial|trusted by \d|join \d[\d,]*\+? (users|women)/i.test(combined));
  assert.match(landing, /Find your starting point/);
  assert.match(landing, /CBT designed for women/);
  assert.match(landing, /Backup &amp; restore/);
});
