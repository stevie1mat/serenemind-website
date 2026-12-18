# Test results

Run date: December 17, 2026. Environment: macOS (darwin), Node v20.20.2, Next.js 16.5.2, static export (`output: "export"`).

## Automated checks

| Check | Command | Result |
| --- | --- | --- |
| TypeScript | `npx tsc --noEmit` | Passed (0 errors) |
| ESLint | `npm run lint` | Passed (0 errors, 0 warnings) |
| Unit / static / build-output tests | `npm test` | **33 passed, 0 failed** |
| Production build | `npm run build` | Passed — **78 static pages** generated (home, `/app` + 26 tool routes, `/cbt` + 8 guides, `/articles` + 5 articles, `/tools` + 22 checks, privacy, terms, account, delete-account, sitemap, robots, manifest, OG/Twitter images) |

### `npm test` coverage (33 tests)

- **Backup crypto and validation (8 tests):** Web Crypto parameters (PBKDF2-HMAC-SHA-256, 600,000 iterations, 16-byte salt, AES-256-GCM, 128-bit tag, 12-byte IV), plaintext/password absent from file, fresh salt/IV per backup, wrong password rejected, tampered ciphertext/header/iterations rejected, damaged JSON/wrong format/unsupported version rejected, weak password and invalid records rejected, validly encrypted unsupported schema rejected, merge keeps newer by ID and prevents duplicates.
- **Local IndexedDB storage (10 tests):** save and reopen without account, update without duplicate, delete entry, clear all, merge restore, replace restore, invalid restore leaves existing progress unchanged in both modes, v1 → v2 migration preserves records and creates indexes/meta store, unavailable IndexedDB reports `unavailable`, quota failure reports `quota`, invalid local records rejected.
- **Static source scans (7 tests):** local storage/backup modules make no network requests; personal tool components make no network requests; Renne sends only to `/api/renne` with consent and does not read local progress; worker has no `/api/account` routes or records import and gates community; no ad trackers/session replay/content analytics; private tools noindex and excluded from sitemap; landing page avoids absolute privacy claims and unsupported social proof.
- **Build output (8 tests):** all required pages exist; sitemap includes guides/public tools and excludes private screens; robots disallows private screens and API; private pages noindex and public pages indexable; public pages have unique titles/descriptions/canonicals; JSON-LD is valid and matches visible content; landing sections present; privacy policy covers local storage, backups, hosting logs, AI and community.

## Browser verification (Playwright, Chromium headless)

Preview: static export served at `http://127.0.0.1:4173` by a local Node static server that maps extensionless routes to `.html` files. Script: `/tmp/sm_verify.py` (temporary verification script, not part of the app). Result: **21 checks passed, 0 console errors, 0 page errors.**

| # | Check | Result |
| --- | --- | --- |
| 1 | Landing page renders with hero, canonical and indexable robots | Passed |
| 2 | Hero CTA "Open free CBT tools" opens `/app` dashboard without login | Passed |
| 3 | Check-in saves to IndexedDB, survives reload, shows reminder, makes no API upload | Passed |
| 4 | Guided thought journal (3 steps, trap, evidence, balanced thought, complete) saves and reopens | Passed |
| 5 | Encrypted backup downloads with AES-GCM/PBKDF2 envelope and no plaintext | Passed |
| 6 | Wrong backup password rejected; existing progress unchanged | Passed |
| 7 | Preview shows backup date/counts; merge restores without duplicates; reminder dismisses | Passed |
| 8 | Replace restore requires explicit checkbox + confirmation and removes extra local entries | Passed |
| 9 | Damaged backup file rejected; existing progress unchanged | Passed |
| 10 | Delete-all requires typed `DELETE` and clears IndexedDB | Passed |
| 11 | Unavailable IndexedDB shows honest error and does not pretend to save | Passed |
| 12 | Renne requires consent, sends only conversation to `/api/renne`, fails gracefully when unavailable | Passed |
| 13 | Community module is disabled and explains pending sign-in decision | Passed |
| 14 | Public tool check runs in-page and shows result | Passed |
| 15 | CBT guide page renders with canonical, sources and indexable robots | Passed |
| 16 | Private backup page is noindex | Passed |
| 17 | Keyboard: first Tab reaches skip link; Enter jumps to main content | Passed |
| 18 | Mobile 390px layouts have no horizontal overflow; menu opens and closes with Escape | Passed |
| 19 | All 20 additional tool pages render their distinct workflow heading | Passed |
| 20 | Cross-tab sync: save and delete in one tab update another open tab | Passed |
| 21 | No personal-progress API uploads occurred during personal tool journeys | Passed |

### Visual review

Screenshots were captured to `/tmp/sm-shots` (temporary, outside the project) and reviewed for desktop (1440px) and mobile (390px):

- `desktop-landing.png`, `mobile-landing.png`, `viewport-mobile-top.png`
- `desktop-dashboard.png`, `mobile-dashboard.png`
- `desktop-checkin.png`, `viewport-checkin-top.png`, `mobile-checkin.png`
- `desktop-progress.png`, `desktop-guide.png`, `desktop-tool-check.png`
- `viewport-tool-top.png`, `viewport-tool-scrolled.png`, `mobile-menu.png`

The review confirmed the peony/blush palette, sticky header, workspace navigation, readable cards/forms, mobile menu, and no horizontal overflow. A mobile header CTA wrapping issue was found and fixed (header CTA hidden below 600px). Full-page screenshots can show sticky/fixed elements mid-page; viewport screenshots confirmed the header sticks correctly at the top and the skip link stays hidden until focused.

## Not verified in this run

- Real Cloudflare Workers/D1/Resend/Google OAuth/OpenAI integration (worker routes are typechecked and statically scanned, but no live deployment or credentials were configured; deployment was not requested).
- Real mobile app builds or app-store flows.
- Browsers other than Chromium (Safari, Firefox) and real screen-reader software.
- Every interaction in all 20 secondary tools was not individually E2E-tested; those pages were render-checked and their workflows were reviewed in code. Core journeys (check-in, journal, backup/restore, deletion, storage failure, AI consent, community disabled, cross-tab sync, mobile layout) were E2E-tested.
- Production domain/DNS, analytics-free hosting headers, and real download retention (the UI explicitly does not claim a browser download proves the file was kept).
