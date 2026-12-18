# External configuration still required

Nothing below was configured, deployed or purchased in this work. The webapp and all personal tools work locally without any of these.

## 1. Hosting and domain (required to publish)

- Build the static export: `npm run build` (outputs to `out/`).
- Deploy `out/` plus the worker (`worker/index.ts`) to Cloudflare Workers/Pages, or host `out/` on any static host that maps clean URLs to `.html` files.
- Point `serenemindcbt.com` DNS and TLS at the chosen host.
- Set `NEXT_PUBLIC_SITE_URL` at build time if the production origin differs from `https://serenemindcbt.com`.
- The worker's `assets.directory` is `./out`; run `npm run build` before `wrangler deploy`.

## 2. Optional Renne AI companion

Renne is optional and returns a clear unavailable state when not configured. Personal tools do not depend on it.

- Create a Cloudflare D1 database and replace `REPLACE_WITH_SERENEMIND_D1_ID` in `wrangler.jsonc` with the real database ID.
- Apply migrations: `npm run db:remote` (or `npm run db:local` for local Wrangler).
- Set server-side secrets/vars (never exposed to the browser):
  - `AI_API_KEY` — provider API key
  - `AI_MODEL` — model name
  - `SESSION_SECRET` — random 32-byte secret
- The worker currently calls the OpenAI chat completions endpoint; change the provider call in `worker/index.ts` if using a different provider.
- Rate limiting uses the D1 `auth_limits` table (200 requests/day global budget in the current worker code).

## 3. Community module (disabled by default — decision needed)

The Support Circle is **not enabled**. Before enabling it, decide whether sign-in should be required for participation. If community accounts are approved:

- Set `COMMUNITY_ENABLED=true` in `wrangler.jsonc` vars (or `.dev.vars` locally).
- Use separate SereneMind configuration and storage. Never copy Lampstand credentials, D1 data or user data.
- Configure:
  - `SESSION_SECRET`
  - `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` (if Google OAuth is used)
  - `RESEND_API_KEY`, `EMAIL_FROM` (if email verification/password reset is used)
  - `MODERATOR_TOKEN` (server-side moderation token)
  - `SITE_ORIGIN` if the worker origin differs from the public site
- Apply migrations `0001`–`0003` plus `0004_drop_personal_records.sql` to the SereneMind D1 database.
- Confirm participation rules, moderation workflow and privacy-policy updates before launch.
- Keep `NEXT_PUBLIC_COMMUNITY_ENABLED` unset/false; the UI intentionally stays in the "not enabled" state even if the server flag is on until the launch is approved.

## 4. Mobile app links

- `NEXT_PUBLIC_APP_STORE_URL` — defaults to an App Store search URL.
- `NEXT_PUBLIC_PLAY_STORE_URL` — defaults to the SereneMind CBT Play Store package URL.
- Mobile downloads are secondary links in the footer and final CTA.

## 5. Contact and policy details

- Support email is `support@serenemindcbt.com` in `lib/site.ts`; update if a different address is used.
- Review `app/privacy/page.tsx` and `app/terms/page.tsx` before launch if hosting, AI provider or community details change.
- Re-verify competitor research notes in `docs/mindshift-research.md` before publishing any comparison content.

## 6. Not configured (intentionally)

- No paid services, subscriptions, billing or checkout.
- No advertising trackers, session replay or content analytics.
- No deployment, DNS changes, git push or production data changes were made.
