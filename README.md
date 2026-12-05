# PACS-Ready

**PACS-Ready** is a fast, mobile-first, offline-capable web app for small paddy and wheat farmers in Bihar, India. After harvest, it helps answer one practical question:

> **"What should I do with my harvest right now?"**

It gives one clear action: **`DRY_THEN_PACS`**, **`GO_TO_PACS_NOW`**, or **`SELL_TO_TRADER`**.

> **Important Disclaimer:** PACS-Ready helps you plan. It is not an official tool. The PACS centre's own meter and office make the final decision on moisture, rates and documents. Please confirm with your local PACS office before you travel.

---

## Problem & Who It Helps
Bihar replaced traditional APMC mandis with village-level cooperative societies (**PACS** — Primary Agricultural Credit Societies) that procure paddy and wheat at Minimum Support Price (MSP). In practice, small farmers face three connected hurdles:
1. **Moisture rejection:** PACS centres reject grain that is too wet, costing farmers transport trips and waiting time.
2. **Registration & paperwork:** Farmers must be registered with their PACS and carry required documents.
3. **Urgent cash / loan pressure:** Farmers who need cash immediately cannot always wait for sunny drying days and PACS queues, forcing them to sell to local traders below MSP.

**Who it helps:** Small paddy and wheat farmers in Bihar's 38 districts (and agricultural helpers/relatives assisting them) on basic Android smartphones with slow or intermittent internet.

---

## Existing Tools & Their Gaps
- **Government procurement portals:** Focus on registration and official notices, not day-to-day post-harvest timing ("Should I dry today or go now?").
- **Generic weather apps:** Show rain numbers, not how many days of drying + PACS buffer are needed before a loan due date.
- **Heavy AI chat apps:** Require constant internet, large downloads, and often invent unverified MSP or moisture numbers.

PACS-Ready bridges this gap with a lightweight, deterministic rule engine, local weather awareness, offline support, and zero fabricated numbers.

---

## How AI Is Used (and Kept Safe)
- **Zero AI in the decision:** All logic in `lib/decide.ts` is pure, deterministic TypeScript tested with Vitest.
- **Optional plain-language summary (`POST /api/explain`):** When online and configured, the server sends the structured decision result to Google Gemini (`GEMINI_MODEL`) to write 3 short, easy-to-read lines.
- **Strict guardrails:** The system prompt forbids changing the action, adding new numbers, or giving advice outside the provided data. Input size is capped, requests are rate-limited, an 8-second timeout is enforced, and no personal data is stored or logged.
- **Graceful fallback:** If offline, unconfigured, or timed out, the app immediately shows the built-in rule-based 3-line summary.

---

## Offline Behaviour
- **PWA & Service Worker (`public/sw.js`):** Caches the app shell and all 5 static pages (`/`, `/check`, `/how-it-works`, `/faq`, `/about`) so the app opens without signal.
- **Client-side decision engine:** Runs entirely in the browser with no backend required for the core decision.
- **Weather cache:** The last Open-Meteo 7-day forecast for a district is saved in `localStorage` with a timestamp (`"Weather last updated ..."`). If neither live nor cached weather is available, the engine still runs and flags `WEATHER_UNAVAILABLE`.
- **Offline banner:** Displays a clear message in simple English when the device is offline.

---

## SEO Choices
- Server-rendered HTML on all 5 routes (`/`, `/check`, `/how-it-works`, `/faq`, `/about`), each with one `<h1>` and `h1 > h2 > h3` hierarchy.
- Next.js Metadata API for unique `<title>`, `<meta name="description">`, canonical URLs, Open Graph, Twitter cards, and generated `opengraph-image.tsx`.
- `app/sitemap.ts` (all 5 pages) and `app/robots.ts` (allows `/`, disallows `/api/`).
- JSON-LD structured data: `WebApplication` on `/` and `FAQPage` on `/faq` matching visible text.

---

## Limits & Unverified Items
- **Unverified config values:** `config/rules.json` keeps MSP per quintal, max moisture %, and the document checklist marked `"verified": false` (with `null` values for MSP and moisture limit) until verified by the maintainer.
- **Generic PACS questions (`config/pacs-questions.json`):** Marked `"verified": false` ("Generic question, not official PACS guidance"). Each result selects 3–5 questions ordered by registration, moisture, or loan payment urgency, with tick boxes and no fabricated answers.
- **No hidden assumptions:** Any money gap calculation depending on a `null` MSP is hidden in the UI, and unverified items show an `unverified` badge.
- **Helper mode & sharing:** Optional `"I am helping a farmer"` mode lets a helper enter a farmer nickname and reset between farmers; nothing is saved or logged on any server. `"Copy summary"` and `"Share"` (Web Share API with copy fallback) format the full plan locally.
- **Approximate coordinates:** `config/districts.json` uses approximate district centroids (`approximate: true`) for Open-Meteo forecasts; village-level rain can differ.

---

## Setup & Environment Variables

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment variables
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

| Variable | Required | Description |
| --- | --- | --- |
| `GEMINI_API_KEY` | Optional | Server-only Google Gemini API key for `POST /api/explain`. If omitted, the app falls back to rule-based explanations. |
| `GEMINI_MODEL` | Optional | Gemini model name (e.g. `gemini-3.5-flash-lite`). |
| `NEXT_PUBLIC_SITE_URL` | Optional | Public base URL for canonical links, `sitemap.xml`, and OG tags (defaults to `https://pacs-ready.vercel.app`). |

### 3. Run locally & test
```bash
npm test        # Run Vitest unit tests
npm run build   # Production build
npm run dev     # Local dev server
```

---

## Deploy to Vercel
1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the project in Vercel (framework preset: **Next.js**).
3. Add `GEMINI_API_KEY`, `GEMINI_MODEL`, and `NEXT_PUBLIC_SITE_URL` in Vercel **Project Settings → Environment Variables**.
4. Deploy. Static pages are served from the edge, and `/api/explain` runs as a serverless function.
