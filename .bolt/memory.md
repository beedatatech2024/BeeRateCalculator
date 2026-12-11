# Project memory

## Product intent & audience

- Bee Data billing calculator: single-viewport, no-scroll tool converting one "Beaconhills Billing Rate (Y)" (USD/hr) into pay options: "Entellects Billing to Beaconhills" (X = Y − 20), W2 High (X×0.80) / Low (X×0.75), C2C High (X−5) / Low (X−10).
- All client-side; no backend, auth, or persistence. Users: recruiters/coordinators comparing pay options.
- Sharing via "Copy summary" (clipboard) and "Download" (text file, e.g. `billing-rates-y100.00.txt`), both disabled until a valid rate is entered; shared summary-text helper reused by both.
- Validation: empty input → "—" with hint; Y ≤ 30 → "Rate must be greater than $30", results hidden; decimals allowed.
- Test case Y=100 → X=$80.00, W2 $64.00/$60.00, C2C $75.00/$70.00.

## Brand personality & voice

- Professional fintech-tool tone: precise, instant, reliable; concise instructional copy.

## Visual design & UX direction

- Must fit in one viewport on desktop — no scrolling; all values visible at once.
- Bee Data brand: custom bee logo in an amber badge; header title is now "Bee Data Calculator" (renamed from "Bee Data Billing Calculator" per user); subtitle "Enter one rate, see every pay option"; lucide-react icons. Browser tab title still reads "Billing Rate Calculator" — mismatch flagged, change pending user confirmation.
- Deep navy background, white cards, soft shadows, rounded corners; Inter font, large readable numbers.
- Layout: left column with rate input ($ prefix, /hr suffix), Copy summary + Download buttons side by side, Reset; right side shows Billing Rate (Y) and Entellects Billing to Beaconhills (X) as large top tiles, then W2/C2C cards side by side with High (teal) / Low (amber) figures.
- No visible formula/breakdown text in UI: formula captions and the "Y − $20.00 → X" connector strip were removed per user — cards show only amounts.
- Color always paired with a text label (never color alone). Interactions: count-up numbers, live updates while typing.

## Decisions, constraints & rationale

- User prefers results-only display: all calculation breakdowns stripped from UI; math unchanged.
- Header retitle to "Bee Data Calculator" (user request); rest of app labels unchanged.
- X tile relabeled from "Entellects Received" to "Entellects Billing to Beaconhills" across tile and summary text.
- Download implemented via shared summary-text helper; generates a Blob text file client-side, no new libraries.
- Bar chart / rate comparison removed earlier per user — replaced by value tiles; keep only if user asks.
- Earlier invoice/bill app (Supabase, line items, history drawer) fully replaced; no persistence.
- Vite + React + TypeScript + Tailwind; `.bolt/prompt` conventions followed (`@/` alias, lucide-react only).
- Rates logic inline; results read-only, currency with 2 decimals.

## Open questions & assumptions

- Browser tab title ("Billing Rate Calculator") not yet updated to match new header — awaiting user confirmation.
- Fixed constants ($20 offset, W2 20%/25%, C2C $5/$10) hardcoded — future flexibility unknown.
- Whether summary/export text should also omit formulas (currently keeps breakdown in shared summary) — unconfirmed.
- USD-only; exports are plain text only (.txt download, clipboard copy) — no PDF/print requested yet.
- Desktop viewport-height fit assumed as target; behavior on very short screens unverified.