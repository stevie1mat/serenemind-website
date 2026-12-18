# Feature coverage: mobile app to webapp

This document maps every active SereneMind mobile-app screen and behaviour to its web implementation and verification status. The webapp is a local-first CBT toolset: personal entries save in this browser using IndexedDB, no account is needed, and encrypted backups are created and restored in the browser.

Verification legend:

- **E2E tested** — exercised in the Playwright browser run against the static export (see `docs/test-results.md`).
- **Unit tested** — covered by `npm test` (backup crypto, IndexedDB storage, merge/replace, migrations, static scans, build output).
- **Rendered** — page loaded in Playwright and its distinct workflow heading/content confirmed; deeper interactions were not individually E2E-tested.
- **Implemented, not E2E tested** — code and build verified, but the specific interaction was not run in a browser.
- **Disabled by design** — preserved as disabled/unavailable, as required.

## Core check-ins and history

| Mobile app screen / feature | Web route / component | Web implementation | Verification |
| --- | --- | --- | --- |
| Home / mood check-in entry | `/app` — `Dashboard` | Quick mood links open a check-in with the chosen mood; recent check-in summary; tool search and category filters. | E2E tested |
| Create check-in (mood, anxiety, sleep, body sensations, influences, notes, next step) | `/app/check-in` — `CheckInTool` | Full form with mood radio group, anxiety slider 0–10, optional sleep, symptoms, influences, notes and next step. Saves to IndexedDB and resets after a successful save. | E2E tested |
| Check-in summary / gentle summary | `/app/check-in` — `CheckInTool` | Descriptive recent count, average anxiety and mood counts; explicitly labelled descriptive, not diagnostic. | E2E tested |
| Check-in history / details / edit | `/app/check-in`, `/app/progress` — `CheckInTool`, `ProgressCenter` | History list with edit and delete; full entry details and search/filter in My Progress. | E2E tested |
| Progress history and summaries | `/app/progress` — `ProgressCenter` | Entry count, tool count, last backup date, filter by tool, text search, expandable entry data, delete entry. | E2E tested |
| Progress export | `/app/progress` — `ProgressCenter` | Plain CSV download with an explicit unencrypted-file warning and spreadsheet-formula escaping; encrypted backup is the recommended path. | Implemented, not E2E tested (button and warning code reviewed; backup E2E tested) |
| Progress deletion | `/app/progress` — `ProgressCenter` | Delete individual entries; delete all local progress requires typing `DELETE`; clears IndexedDB records and meta. | E2E tested |
| Account / sign-in / sign-up / password reset / delete account | `/account`, `/delete-account` | No personal-progress account exists on web. Informational noindex pages explain local progress, deletion and separate mobile-app account deletion. | Rendered + build-output tested (noindex) |

## Mind Lab

| Mobile app screen / feature | Web route / component | Web implementation | Verification |
| --- | --- | --- | --- |
| Thought Journal list | `/app/journal` — `JournalTool` | History of saved thought records with summary, balanced thought, traps, edit and delete. | E2E tested |
| Thought Journal: define worries / situation and automatic thought | `/app/journal` — step 1 | Guided 3-step record: situation, automatic thought, anxiety before. Validation prevents empty required fields. | E2E tested |
| Thought Journal: trap selection | `/app/journal` — step 2 | Select up to the app limit of thinking traps, shows trap question, evidence for/against fields. | E2E tested |
| Thought Journal: balanced thought | `/app/journal` — step 3 | Balanced thought, anxiety after, mark complete; saves to IndexedDB and shows saved confirmation. | E2E tested |
| Thought Journal detail / edit | `/app/journal` — history actions | Edit reloads record into the guided steps; delete with confirmation. | Implemented, not E2E tested |
| Coping Cards | `/app/coping-cards` — `CopingCardsTool` | Create cards from categories/prompts or own statement, favourite/unfavourite, filter, edit and delete; saved locally. | Rendered |
| Belief Experiments | `/app/experiments` — `ExperimentsTool` | Create a testable belief, safe action, prediction, belief rating and review date; reflect with outcome, learning and belief after; ongoing/reflected tabs. | Rendered |
| Thinking Traps / cognitive distortions | `/app/thinking-traps` — `ThinkingTrapsTool` | Nine traps with description, anxious thought, balanced example and question; write and save a personal balanced response. | Rendered |
| Learn Library | `/app/learn` — `LearnLibraryTool` | Category filters, lesson list, full lesson view, mark as read saved locally. | Rendered |
| Learn detail | `/app/learn` — lesson view | Lesson sections, educational disclaimer, link to Thought Journal. | Rendered |

## Action Paths

| Mobile app screen / feature | Web route / component | Web implementation | Verification |
| --- | --- | --- | --- |
| Facing Fears / courage ladders list | `/app/fear-ladder` — `FearLadderTool` | Create ladders with title, fear and why it matters; list saved ladders. | Rendered |
| Create fear ladder / ladder details / step completion | `/app/fear-ladder` — `FearLadderTool` | Add steps with anxiety ratings, mark steps complete, save reflection; progress persists locally. | Rendered |
| Comfort-zone challenges | `/app/challenges` — `ChallengesTool` | Suggested or custom challenges, predicted vs actual anxiety, completion prompts and reflection; active/completed tabs. | Rendered |
| Goals list / create goal / goal detail | `/app/goals` — `GoalsTool` | Create goals with why and target date, add small steps, mark steps complete, delete. | Rendered |
| Daily rituals / healthy habits | `/app/habits` — `HabitsTool` | Default and custom rituals, daily check-off, detail text, remove; saved locally. | Rendered |

## Calm & Care

| Mobile app screen / feature | Web route / component | Web implementation | Verification |
| --- | --- | --- | --- |
| Guided breathing | `/app/breathing` — `BreathingTool` | Gentle 4-in/6-out and 4–7–8 modes, animated orb, 2-minute timer, pause/continue/reset, log session locally. | Rendered |
| Quick relief / grounding | `/app/quick-relief` — `QuickReliefTool` | Guided 5-4-3-2-1 grounding steps, optional observation, save completed session, links to breathing and other relief tools. | Rendered |
| Safety plan / personal anchor plan | `/app/anchor-plan` — `AnchorPlanTool` | Warning signs, coping actions, trusted contacts, professional support and safer surroundings; saves locally. | Rendered |
| Anxiety type / practice plan | `/app/anxiety-plan` — `AnxietyPlanTool` | Focus selection, next-hour action, weekly practice goal; saves locally. | Rendered |
| Optional AI assistant | `/app/renne` — `RenneTool` | Explains what is sent and to whom before sending; requires explicit consent; sends only conversation text (last 8 messages) to `/api/renne`; never reads local progress; graceful unavailable state. | E2E tested (consent, request body, unavailable state) |
| Support Circle community | `/app/community` — `Community` | Separable module, disabled by default. Explains pending sign-in decision, planned participation rules and moderation controls. No posting or sign-in UI. Worker routes gated behind `COMMUNITY_ENABLED`. | E2E tested (disabled UI) + static/worker scan |

## Women+

| Mobile app screen / feature | Web route / component | Web implementation | Verification |
| --- | --- | --- | --- |
| Women's wellness home / results | `/app?category=Women%2B`, `/cbt/womens-wellbeing-and-cbt` | Women+ category filter and dedicated guide; dashboard highlights life-stage tools. | E2E tested (dashboard) + build-output tested (guide) |
| Cycle insights / reflections | `/app/cycle` — `CycleTool` | Log period start, cycle length, mood and notes; calendar estimate with explicit non-contraception and non-diagnosis caveats; saved locally. | Rendered |
| Life-stage check-in | `/app/life-stage` — `LifeStageTool` | Life-stage selection, focus areas, notes and next step; saved locally. | Rendered |
| Perimenopause toolkit | `/app/perimenopause` — `PerimenopauseTool` | Focus areas, sleep, distress, concerns, calming action and provider questions; saved locally. | Rendered |
| Postpartum pathway | `/app/postpartum` — `PostpartumTool` | Hardest part, support person, concrete request and self-care step; urgent-help guidance; saved locally. | Rendered |
| Boundary scripts | `/app/boundary-scripts` — `BoundaryScriptsTool` | Situation categories, example scripts, own script, save and delete; saved locally. | Rendered |
| Women's quick relief packs | `/app/relief-packs` — `ReliefPacksTool` | Four packs (hormonal anxiety, night spiral, work overwhelm, sleep protection), three steps each, optional timer, save completed session. | Rendered |
| Appointment preparation | `/app/care-notes` — `CareNotesTool` | Symptoms, triggers, what has been tried, questions; print/copy summary; saved locally. | Rendered |
| Life-stage circles | `/app/life-stage-circles` — `LifeStageCirclesTool` | Private conversation prompts and reflection; explicitly states community posting is not enabled and nothing is posted automatically. | Rendered |

## Disabled, separate or out-of-scope mobile features

| Mobile app feature | Web status | Notes |
| --- | --- | --- |
| SereneMind Plus subscription / subscription-only programs / subscription-only AI plans | **Disabled by design** | Dashboard shows disabled buttons labelled "Unavailable in this release"; no checkout or billing. |
| Community accounts / Google OAuth / email auth / moderation | **Disabled by design** | Worker auth and community routes return 404 while `COMMUNITY_ENABLED` is not `"true"`. Sign-in requirement is an open decision before enabling. |
| Mobile account sync / cloud personal progress | **Replaced by local-first storage** | No `/api/account/*` routes; legacy `records` table dropped by migration `0004`. Personal progress is never uploaded. |
| Onboarding / welcome / splash screens | **Replaced by immediate access** | Landing page leads with "Open free CBT tools"; webapp opens directly with no sign-up wall. |
| Mobile push/local notifications | **Not implemented** | No browser push or scheduled reminders in this release; backup reminder is in-app only. |
| Mobile app account deletion | **Separate product** | `/delete-account` explains mobile-app deletion steps and local web progress deletion separately. |

## Cross-cutting web features

| Feature | Implementation | Verification |
| --- | --- | --- |
| Local IndexedDB storage with versioned schema and migrations | `lib/local/db.ts` — DB `serenemind-progress` v2; v1 records store migrated to v2 with indexes and meta store. | Unit tested (save/reopen, update, delete, clear, migration, unavailable, quota, invalid records) |
| Honest saving/saved/error states | `LocalProgressProvider`, `SaveBar`, `StorageNotice`, `LocalStatusPill` | E2E tested (saved, unavailable storage, error) |
| Cross-tab safety | BroadcastChannel + localStorage ping + visibility/focus refresh; IndexedDB source of truth. | E2E tested (save/delete reflected in second tab) |
| Encrypted backup download | `lib/local/backup.ts`, `BackupCenter` — PBKDF2-HMAC-SHA-256 600,000 iterations, random 16-byte salt, AES-256-GCM, fresh 12-byte IV, AAD-bound header, versioned format. | Unit tested + E2E tested |
| Restore with preview, merge/replace, duplicate prevention, atomic failure | `BackupCenter`, `restoreRecords` — validates before write; single readwrite transaction; merge keeps newer by ID; replace requires checkbox + confirmation dialog. | Unit tested + E2E tested (wrong password, damaged file, merge, replace, no duplicates) |
| Backup reminder | Dismissible banner when progress changed since last successful backup in this browser. | E2E tested (appears, dismisses) |
| Privacy communication | Landing "How your data stays yours" / "Your progress stays with you", privacy policy, FAQs, tool notices. | Build-output tested + reviewed |
| SEO pages and crawlability | `/cbt` hub + 8 guides, `/articles`, `/tools`, `/app` public tools, sitemap, robots, canonicals, OG/Twitter images, Article/Breadcrumb/FAQ/WebApplication JSON-LD. | Build-output tested (unique titles/descriptions/canonicals, sitemap, robots, noindex, structured data) |
| Private screens kept out of indexing | `progress`, `backup`, `community`, `renne`, `/account`, `/delete-account` are noindex and disallowed in robots; excluded from sitemap. | Build-output tested |
| Responsive layout and keyboard access | Sticky header, mobile menu with Escape close, skip link, focus-visible styles, 390px layouts without horizontal overflow. | E2E tested (mobile overflow, menu, skip link) |
