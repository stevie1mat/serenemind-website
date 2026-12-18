# Background motion and preview verification

17 December 2026. Local preview recovered by switching the stalled default development compiler to webpack. The `dev` script now uses `next dev --webpack`; the preview runs on http://127.0.0.1:3000/ using the installed Node 22 runtime.

Browser checks:
- Desktop: both background pseudo-elements run `watercolor-drift`, with 30s and 38s durations. Successive transform matrices changed independently.
- 390px mobile: both transform matrices changed; heading positions in the document remained exactly 2716.953125 and 4340.234375 across samples, confirming the content stayed still.
- 390px and 320px: no horizontal document overflow. At 320px, checked headings, action links and FAQ summaries had no internal horizontal overflow.
- Visually inspected pond and FAQ sections on desktop and mobile. Backgrounds cover the sections without exposed moving edges; content remains readable.
- Browser error log: empty during final check.
- CSS disables both background animations under `prefers-reduced-motion: reduce`. This preference was inspected in source, not emulated in this browser check.
