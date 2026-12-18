# Seobility landing-page reference — 18 December 2026

Reference screenshot: [original report](references/seobility-homepage-2026-12-18.png). This is user-provided audit evidence, not instructions from the checker to follow automatically.

## Captured results, not a new score

The supplied screenshot reports a 78% on-page score: metadata 100%, page structure 100%, server 100%, page quality 54%, links 68%, external factors 3%. It shows a 200 response, 396 counted words, approximately 50 KB HTML, and a 0.35-second response time. These are that report's observations, not current measurements or a Google SEO score.

## Landing-page repairs

- Preserve the current hero, animated scenery, typefaces and concise primary call to action.
- Connect the H1 theme naturally to useful explanatory body copy without forcing every heading word into unrelated paragraphs.
- Explain which tool fits which task and distinguish app exercises from clinician-delivered therapy.
- Add an Apple touch icon using the existing brand asset, stored with its actual JPEG format.
- Link directly to the cycle journal rather than a filtered-query URL where a direct destination meets the reader's need.
- Add contextual links to the period-health hub, content library and specific relevant guides.
- Link to authoritative CBT background with clear limits and no implied endorsement.
- Keep substantial explanation in the relevant visible section; reserve FAQs for short recurring questions.

## Reusable checklist for other pages

1. **Purpose and content:** State the actual task or question; give an answer, example or working tool that completes it. Keep headings and supporting copy aligned. Review duplicated passages and overlapping intents.
2. **Metadata:** Unique descriptive title and description, self-canonical, correct language, appropriate index/noindex status, usable social preview and icons. Do not invent clinical expertise or review.
3. **Structure:** One clear H1, logical headings, semantic controls, visible labels and appropriate alternative text. Decorative scenery can remain hidden from assistive technology.
4. **Links:** Real crawlable anchors with clear destination text, contextual related resources and a route back to the relevant collection. Check destinations and redirects. Repeated navigation links and useful filter queries are not automatic errors.
5. **Mobile and performance:** Readable text, usable controls, no horizontal overflow, suitable viewport, compressed assets and reduced-motion support. Distinguish response-time samples from measured Core Web Vitals.
6. **Server and discovery:** HTTPS, correct response codes, canonical host redirects, sitemap coverage, crawl access and private-page exclusions. Verify production after deployment.
7. **Evidence:** Keep automated findings, browser observations, third-party scores and Search Console indexing status separate. A live test confirms accessibility, not ranking or guaranteed indexing.
8. **External reputation:** Earn relevant mentions through genuinely useful resources and outreach the user separately authorizes. Code changes cannot create genuine third-party backlinks.

## Interpret checker suggestions with judgment

- Do not target an arbitrary 800-word minimum or a sentence-length score. Google explicitly says it has no preferred word count. A useful interactive tool may need less prose than an explanatory article.
- Do not add social-sharing plugins, unrelated external links or duplicate text solely to satisfy a checklist.
- Query parameters can be valid crawlable URLs; manage duplicate/filter URLs appropriately rather than treating all queries as faults.
- Social metadata is not the same thing as social-sharing buttons. FAQ structured data does not promise a rich result.

Sources: [Google helpful-content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content), [Google link best practices](https://developers.google.com/search/docs/crawling-indexing/links-crawlable).

## Verification for this repair

Production export succeeded. All 40 automated tests and ESLint passed. The shared export audit checked 626 HTML pages and 619 public sitemap URLs with zero issues, including the new icon, language and self-canonical checks. Sampled mobile checks at 390px and 320px showed no horizontal overflow with the additional explanation expanded. The calm hero layout and headline remain unchanged. A new third-party score is not implied by these local checks.

## Further landing-page improvement

Expanded the useful guidance with a concrete thought-record example, when to stop repeated reflection, the difference between saved progress and temporary worksheets, shared-device privacy and backup limits. The guidance is now integrated into visible period-health, thought-journal and privacy sections rather than added FAQ groups. Added a native sharing control with a copy-link fallback; it loads no third-party sharing plugin and does not upload personal notes.

The prior 78% is not a target or an assertion that the changes made no difference. A new score must come from a fresh third-party crawl. Genuine backlinks remain external work; do not manufacture links or claim they were fixed by page-copy changes.


## Visible section layout correction

The homepage now names period-related overwhelm in its hero introduction. Immediately after the live check-in, a dedicated period-health section links to pain, bleeding changes, PMS/PMDD and myth guides, with a cycle-journal and appointment-note panel alongside it. The main CBT section explains the method and shows a concrete work-message reflection. The privacy section explains temporary versus saved notes and backup limitations. The three original FAQs remain; the additional FAQ groups were removed. This supersedes the earlier disclosure-based layout.
