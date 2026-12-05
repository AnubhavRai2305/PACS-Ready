# PACS-Ready — Technical Specification

## 1. Purpose
**PACS-Ready** is a mobile-first, offline-capable decision-support web app for small paddy and wheat farmers in Bihar, India. After harvest, it answers one question:
**"What should I do with my harvest right now?"**
and returns one clear action:
- `DRY_THEN_PACS`
- `GO_TO_PACS_NOW`
- `SELL_TO_TRADER`

It is decision support only — not official government advice and not a price predictor.

## 2. Architecture
- **Framework**: Next.js (App Router) + TypeScript + Tailwind CSS
- **Pages (SSG/SSR)**:
  - `/` — Landing page with `WebApplication` JSON-LD
  - `/check` — Server-rendered intro + client-side interactive check tool
  - `/how-it-works` — Plain-English explanation of PACS, MSP, moisture, and rules
  - `/faq` — 7 FAQs with matching `FAQPage` JSON-LD
  - `/about` — Limits, assumptions, privacy, and disclaimer
- **Pure Decision Engine (`lib/decide.ts`)**: Deterministic TypeScript functions with no AI and no network calls.
- **Weather Helper (`lib/weather.ts`)**: Fetches 7-day daily rain forecast from Open-Meteo using approximate district coordinates in `config/districts.json`, caches in `localStorage` with timestamp, and falls back offline.
- **AI Explanation (`POST /api/explain`)**: Server-only Gemini endpoint (`GEMINI_MODEL`, `GEMINI_API_KEY`) that rewrites the rule-based result into 3 short plain-English lines without changing the action or adding numbers.

## 3. Configuration (`config/rules.json` & `config/districts.json`)
- `mspPerQuintal`: `paddy` and `wheat` set to `null` (`verified: false`) until verified against official Bihar procurement notices.
- `maxMoisturePercent`: `paddy` and `wheat` set to `null` (`verified: false`) until verified.
- `assumptions`: Editable defaults (`dryingDays`: `{ dry: 0, slightly_damp: 2, wet: 4 }`, `pacsBufferDays: 2`, `goodDryingDay`: `{ maxRainProbabilityPercent: 25, maxRainMm: 1.0 }`).
- `checklist`: Common PACS document list marked `verified: false` until confirmed.
- `config/pacs-questions.json`: 6 generic, non-official questions (`verified: false`) to ask a PACS office, ordered by registration, moisture, and loan payment urgency.
- `districts.json`: All 38 Bihar districts with approximate centroids (`approximate: true`).

## 4. Decision Rules (`lib/decide.ts`)
1. `daysNeeded = (dryingNeeded ? firstGoodDayIndex : 0) + dryingDaysUsed + pacsBufferDays`.
2. If `loanDueInDays` is provided and `daysNeeded > loanDueInDays` -> `SELL_TO_TRADER`. Money gap (`gapPerQuintal`, `totalGap`) is calculated only if both verified MSP and trader price are non-null.
3. Else if `wetness === "dry"` (and `moisturePercent <= maxMoisturePercent` when both are non-null) -> `GO_TO_PACS_NOW`.
4. Else -> `DRY_THEN_PACS` with expected day range.
5. If `pacsRegistered !== "yes"` and action is not `SELL_TO_TRADER`, prefix steps with `"Confirm your PACS registration first"` and display `"Step 1: Check your PACS registration."` above the main action in the UI (or as a warning below the main action when `SELL_TO_TRADER` wins).
6. Keep `steps` to at most 4 numbered items, always ending with `"The PACS centre's own meter decides. This is an estimate."`.
7. Include `registration:<status>` in `flags` and select 3–5 generic PACS questions (`questionsToAsk`) based on the farmer's situation.

## 5. Offline & PWA
- `public/manifest.webmanifest` + 192px and 512px PNG icons.
- `public/sw.js` caches static pages and app shell.
- Decision engine runs 100% client-side using cached or unavailable weather fallback.
- Offline banner informs the user in simple English when `navigator.onLine` is false.
