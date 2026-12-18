# Content and SEO review — 18 December 2026

## Changes

- Replaced long shared guide passages with 260 separately authored action plans. Each has a distinct descriptive title, preparation, action, pitfall and follow-up. The pre-existing situation-specific perspective, example thought and script remain.
- Tailored all 260 worksheet prompts to their situation. Worksheets focus on recording a response; guides explain practical action. Shared privacy notices and source disclosures remain intentionally consistent.
- Added distinct scope and introductory guidance for all 26 topic collections, including medical, legal and safety limits.
- Removed arbitrary clinical-looking scores from 22 public tools. Each now has three topic-specific prompts and a user-authored next-step plan. No diagnosis or severity profile is inferred from default sliders. Tool answers remain in memory only.
- Replaced unrelated first-four-tool recommendations with topic-based links.
- Corrected overpromising language, fear-practice pacing instructions and estimated reading times in older articles. Original publication dates and URLs remain; actual modifications update the modification date. Added relevant sources rather than claiming clinical review.
- Added `/period-health` and four source-based guides covering care questions around pain, bleeding/timing changes, PMS/PMDD and period myths. Each connects to the relevant note-taking or reflection function, without presenting self-help as treatment for physical causes.

## Checks before deployment

Technical export checks cover every exported public page: title, description, canonical host, single H1, valid structured data, image alt attributes, internal links, homepage reachability, public sitemap coverage and private-page exclusions.

The rendered-content diagnostic compares article pages with articles and worksheets with worksheets. It excludes navigation, source disclosures and collapsed details. It measures widely repeated five-word phrases and nearest-pair five-gram Jaccard similarity; neither is a Google ranking factor or a clinical quality assessment. Thresholds flag pages for editorial review, not an invented SEO score.

Baseline before this rewrite: 614 public pages; maximum widely repeated five-gram proportion 79.9%; maximum nearest-pair Jaccard 0.663. The new export has 619 public pages. Detailed final measurements are in `content-quality-audit.json`; technical results are in `export-audit.json`.

Browser review covered a rendered guide, a tailored worksheet, a revised public tool and the period hub. Mobile checks at 390px and 320px found no horizontal overflow in the sampled layouts; form interaction was checked with synthetic notes.

## Limits and continuing work

The material is AI-assisted and not independently clinically reviewed. No fictional credentials, testimonials, clinician approval or guaranteed ranking claims are added. Sources are background and care information, not endorsements.

The library is not a complete medical reference. Further menstrual-health coverage should address genuinely different questions with checked sources: endometriosis, PCOS terminology, adenomyosis, fibroids, contraception-related bleeding, perimenopause, period products and reproductive-health myths. Add clinician review when available, naming the actual reviewer and scope.

Search intents are editorial hypotheses, not measured keyword volumes. Use Search Console queries and landing-page data after enough time has elapsed to decide which pages merit expansion or consolidation. Technical eligibility does not guarantee indexing, clicks or clinical suitability.

## Final pre-release result

The production build and ESLint passed. All 39 automated tests passed. The export has 626 HTML pages, of which 619 are public sitemap URLs; the technical audit reports zero issues. The content audit covers 271 articles and 260 worksheets, with zero flags under its declared thresholds. Maximum widely repeated five-gram proportion is 39.3% and maximum nearest-pair Jaccard is 0.357. These diagnostics show reduced template overlap, not a guaranteed search result or a substitute for independent review.
