# SereneMind CBT — Search Console review and SEO changes

## Verified Search Console data

Property: `sc-domain:serenemindcbt.com`. Read directly in the signed-in Google Search Console browser on 17 December 2026. No settings, ownership, submissions or validation actions changed.

Performance filter: **Web, 3 months, 17 September–16 December 2026**. Last update shown: 3.5 hours ago.

| Metric | Value |
|---|---:|
| Clicks | 2 |
| Impressions | 286 |
| CTR | 0.7% |
| Average position | 6.4 |

Visible queries: `serenemind` 120 impressions; `serene mind` 6; `mood check in tool` 2; `mood checker` 2; `serene mind therapy`, `is my period pain normal quiz`, `serene`, `serenmind`, `siren mind app`, `gentle cbt`, `mood search`, `seremind` 1 each. All visible query rows showed zero clicks. Query rows do not account for all totals; omitted/anonymized query data is not a reason to assign those clicks to a named query.

| Landing page | Clicks | Impressions |
|---|---:|---:|
| `/` | 2 | 257 |
| `/app` | 0 | 14 |
| `/tools/pms-overwhelm-reset` | 0 | 12 |
| `/tools/cycle-mood-insight-check` | 0 | 11 |
| `/tools/period-pain-stress-check` | 0 | 2 |
| `/tools/interview-anxiety-planner` | 0 | 2 |
| `/articles` | 0 | 1 |
| `/tools` | 0 | 1 |

Page indexing report (last update 13 December): 11 indexed, 28 excluded: 22 discovered but not indexed, 3 crawled but not indexed, 2 redirect URLs, 1 noindex URL. The three crawled examples were two social-preview image URLs and a font asset, not content pages. Discovered examples included all five existing articles and several quick-check tools. These statuses describe the deployed site, not the newer local export.

Sitemap: `https://serenemindcbt.com/sitemap.xml`, Success, 33 discovered pages, submitted 14 March, last read 16 December. Core Web Vitals overview had insufficient data. Breadcrumb overview showed 5 valid, 0 invalid.

## Priorities and work completed locally

1. Preserve the brand’s women-focused identity; improve page-specific snippets for mood check-ins, cycle reflection, PMS overwhelm and period-pain stress. Do not target a diagnostic “normal pain quiz” with misleading reassurance.
2. Improve crawl paths: server-rendered personal-tool directory under an expandable section on `/tools`; related reading on relevant tools; contextual links between articles and exercises; Articles/About links in compact footers.
3. Add two useful, distinct articles rather than a large batch: `/articles/daily-mood-check-in-for-women` and `/articles/pms-anxiety-overwhelm-journal`. Worked examples, limits, healthcare sources, internal tool links, local illustrative images and descriptive alt text included.
4. Update the existing breathing article to match the actual homepage timer, remove unsupported rapid-relief claims and retain its original URL and publication date.
5. Add an About/editorial page with honest authorship, AI assistance disclosure, clinical-review limits and corrections contact. No invented clinician review, rating or testimonials.
6. Add Organization/WebSite identity schema; standardize guide/article/tool canonicals and social previews; concise intent-based titles; visible bylines; Article and Breadcrumb structured data.
7. Retain private-page noindex rules and sitemap exclusions. Add new public pages to the sitemap. Existing URLs and original publication dates preserved.

## Validation

- Isolated production export: `SEO_BUILD=1 node node_modules/next/dist/bin/next build --webpack`. In this Next version the isolated export is written to `.next-seo`.
- Audit: `SEO_EXPORT_DIR=.next-seo node scripts/audit-seo.mjs`. Checks headings, unique public titles/descriptions, canonical host, JSON-LD parsing, image alt attributes, exported internal-link targets, sitemap entries, public-page coverage and reachability from homepage links.
- Tests: `SEO_EXPORT_DIR=.next-seo node --import tsx --test tests/*.test.ts`.
- Browser: new PMS and mood-check-in articles rendered; local image loaded; canonical and title matched; mobile width 390px had no horizontal overflow; expandable tool directory exposed 22 public personal tools.
- Machine-readable export audit: `export-audit.json`.

## Deployment and measurement

Changes are local and have not been deployed. Search Console cannot report their effect yet. Its sitemap is already successful; do not claim re-submission or request indexing of undeployed URLs. After deploying, verify production sitemap/content, inspect important URLs, and compare the same date-length performance periods once enough data has accrued. With only 2 clicks and tiny nonbrand query samples, no statistically reliable CTR lift or keyword-volume conclusion is available today.

Google does not use the meta keywords tag for ranking. Visible helpful content, crawlable links, accurate titles and relevant descriptions matter more than repeating terms. Sources: [Google SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide), [Google snippet guidance](https://developers.google.com/search/docs/appearance/snippet), [people-first content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content).

Final validation result: production export successful; 74 HTML pages audited, 67 sitemap URLs, zero audit issues including crawl reachability. All 33 automated tests passed. ESLint and TypeScript passed. No deployment or Search Console write action performed.
