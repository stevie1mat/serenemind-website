# SereneMind CBT webapp

**Your mind. Your progress. Your device.**

Free CBT tools in your browser. No account needed for personal tools. Save progress on your device and download an encrypted backup whenever you choose.

[Use SereneMind CBT](https://serenemindcbt.com/) · [Browse period-health information](https://serenemindcbt.com/period-health)

## What is here

- **Landing site** (`app/page.tsx`): privacy-first positioning, live webapp preview, progress/backup walkthrough, CBT categories, women's wellness tools, CBT self-help limits, privacy/backup FAQs, final CTA.
- **Webapp** (`app/app/**`): 22 personal CBT tools plus My Progress, Encrypted Backup & Restore, optional Renne AI and a disabled Support Circle module.
- **Local-first storage** (`lib/local/**`): versioned IndexedDB database (`serenemind-progress`, v2 with migrations), honest save/error states, cross-tab sync, merge/replace restore in one transaction.
- **Encrypted backups** (`lib/local/backup.ts`): Web Crypto only — PBKDF2-HMAC-SHA-256 (600,000 iterations, random 16-byte salt), AES-256-GCM (fresh 12-byte IV, 128-bit tag, AAD-bound header), versioned `serenemind-encrypted-backup` v1 format. Password, key and contents never leave the browser.
- **SEO content**: `/cbt` hub + 8 guides, preserved `/articles` and `/tools` URLs, sitemap, robots, canonicals, OG/Twitter images, JSON-LD. Private screens (`progress`, `backup`, `community`, `renne`, `account`, `delete-account`) are noindex and excluded from the sitemap.
- **Worker** (`worker/index.ts`): optional Renne proxy with server-side API key; community/auth routes gated behind `COMMUNITY_ENABLED` (default false). No personal-progress upload API.

## Local development

```bash
npm install
npm run dev          # http://localhost:3000
```

## Build, preview and checks

```bash
npm run build        # static export to out/ (626 HTML pages)
npm run typecheck    # tsc --noEmit
npm run lint         # eslint .
npm test             # 40 unit/static/build-output tests (run build first for build-output tests)
```

To preview the static export locally, run `npm run preview:static` (port 3001). For an isolated SEO build, use `SEO_EXPORT_DIR=.next-seo npm run preview:static`. The preview resolves extensionless article URLs before the matching Next.js RSC directories. `npm run preview:cloudflare` runs `wrangler dev` against `out/` and the worker.

## Privacy model

- Personal tool entries save in this browser's IndexedDB. They are not uploaded to our servers.
- No account is needed to use tools, save progress, view history, or back up and restore.
- Clearing site data or storage, losing the device, or private browsing can cause data loss. Clearing history or cached images alone does not necessarily delete progress.
- We cannot recover local data or a forgotten backup password.
- Hosting requests, optional AI requests and a future community module have separate data flows; see `/privacy`.
- No advertising trackers, session replay or analytics that capture personal tool content.

## Documentation

- [`docs/feature-coverage.md`](docs/feature-coverage.md) — mobile-app feature to web implementation and verification status.
- [`docs/test-results.md`](docs/test-results.md) — automated and browser verification results.
- [`docs/external-configuration.md`](docs/external-configuration.md) — hosting, AI, community and env configuration still required.
- [`docs/mindshift-research.md`](docs/mindshift-research.md) — competitor research notes and claims policy.

## Not done here

No deployment, DNS changes, paid services, git push or production data changes. Community sign-in requirement is still an open decision before enabling that module.

## Vercel production deployment

The live `serenemindcbt.com` project is `serenemind-website` in the existing Vercel account, connected to this repository's `main` branch. A push to `main` starts its production deployment. The user explicitly authorized this release on 18 December 2026; that authorization supersedes the earlier local-only restriction for this release. The Cloudflare Worker configuration remains optional and is not the production deployment target.

The expanded public content includes 260 everyday guides, 260 private reflection worksheets and 26 topic collections. Legacy draft URLs redirect to the finished article URLs through `vercel.json`.
