export interface QaItem {
  id: string;
  question: string;
  shortAnswer: string;
  deeperAnswer: string;
  ifPushedQ: string;
  ifPushedA: string;
  whereInRepo: string[];
}

export interface QaSection {
  id: string;
  title: string;
  items: QaItem[];
}

export const QA_SECTIONS: QaSection[] = [
  {
    id: "A",
    title: "A. Problem and Users",
    items: [
      {
        id: "A1",
        question: "What problem are you solving, and for whom? Why Bihar, why PACS?",
        shortAnswer:
          "After harvest, small paddy and wheat farmers in Bihar must decide whether to dry their grain, take it to a village PACS centre now, or sell to a local trader. Wet grain gets rejected at PACS, wasting transport money, while urgent loans often force farmers to sell cheap to traders. PACS-Ready gives a fast, clear recommendation before they travel.",
        deeperAnswer:
          "Bihar procures paddy and wheat through village-level PACS (Primary Agricultural Credit Societies) rather than traditional APMC mandis. Farmers face three connected hurdles: moisture rejection, PACS registration checks, and cash deadlines. Our tool combines grain condition, Open-Meteo rain forecasts for all 38 Bihar districts, and optional loan deadlines into one of three actions: GO_TO_PACS_NOW, DRY_THEN_PACS, or SELL_TO_TRADER.",
        ifPushedQ: "Why focus on post-harvest instead of crop growing?",
        ifPushedA:
          "The biggest immediate cash loss happens right after harvest when a rejected trip or distress sale locks in a lower price.",
        whereInRepo: [
          "README.md",
          "app/how-it-works/page.tsx",
          "config/districts.json",
          "lib/decide.ts",
        ],
      },
      {
        id: "A2",
        question: "Why paddy and wheat only?",
        shortAnswer:
          "PACS in Bihar primarily procure paddy and wheat at MSP, and each crop needs its own verified moisture limits and MSP values. Keeping the MVP focused on these two crops avoids guessing rules for other crops. Adding another crop later only requires adding a config entry.",
        deeperAnswer:
          "In lib/types.ts, Crop is typed as 'paddy' | 'wheat', and config/rules.json stores per-crop mspPerQuintal and maxMoisturePercent entries. Keeping the schema data-driven means expanding to maize or pulses is a configuration and UI option change rather than rewriting the decision engine.",
        ifPushedQ: "What if a farmer grows maize or pulses?",
        ifPushedA:
          "Right now they cannot select those crops; we show only paddy and wheat so we never give rules meant for a different crop.",
        whereInRepo: [
          "lib/types.ts",
          "config/rules.json",
          "components/CheckTool.tsx",
        ],
      },
      {
        id: "A3",
        question: "Who exactly is the user? Can a farmer with a basic phone use it?",
        shortAnswer:
          "The user is a small or marginal paddy or wheat farmer in Bihar—or a family member or village helper assisting them—on a budget Android phone. The form works mostly with large tap buttons (>=48px) instead of typing, uses >=16px high-contrast text, and includes a Large Text toggle.",
        deeperAnswer:
          "On /check, crop, wetness, sun-drying progress, and PACS registration are all tap buttons; only optional numbers (moisture %, loan, trader price, quantity) use numeric inputs. First-load transfer size measured by Lighthouse is ~252 KB, and a service worker caches static pages for offline reuse.",
        ifPushedQ: "What about feature phones without a modern browser?",
        ifPushedA:
          "Feature phones without a web browser cannot run this PWA; reaching them would require an SMS or voice/IVR channel in a future phase.",
        whereInRepo: [
          "components/CheckTool.tsx",
          "components/LargeTextToggle.tsx",
          "app/globals.css",
          "public/sw.js",
        ],
      },
      {
        id: "A4",
        question: "Did you talk to real farmers?",
        shortAnswer:
          "No, we have not conducted field interviews or a pilot with real farmers yet. This MVP was built during the hackathon from public problem context and software engineering constraints. A small village-level pilot with PACS centres and farmers is our immediate next step.",
        deeperAnswer:
          "Because we have not validated our assumptions with farmers or PACS operators yet, config/rules.json marks MSP, max moisture %, and the document checklist as verified: false, and dryingDays and pacsBufferDays are explicitly flagged as editable assumptions in code and UI.",
        ifPushedQ: "How would you run that first pilot?",
        ifPushedA:
          "Test with 20-30 farmers and 2-3 PACS offices in one district over one harvest window, comparing our estimates against actual PACS meter readings and rejection rates.",
        whereInRepo: [
          "config/rules.json",
          "components/AboutContent.tsx",
          "README.md",
        ],
      },
    ],
  },
  {
    id: "B",
    title: "B. Existing Solutions and the Gap",
    items: [
      {
        id: "B1",
        question: "What already exists and why is yours different?",
        shortAnswer:
          "Apps like eNAM and Agmarknet show mandi prices, Plantix diagnoses crop diseases, FarmerChat answers general farming questions, and Bihar Krishi handles state schemes. None of them combine grain wetness, local rain, PACS registration, and a loan deadline into one post-harvest action. PACS-Ready fills that exact timing gap.",
        deeperAnswer:
          "Price portals assume you already know when and where to sell. Crop doctor tools focus on pests before harvest. Warehouse moisture tools require hardware or focus on storage facilities. PACS-Ready is a lightweight, offline-capable decision helper built specifically around Bihar's PACS workflow and cash urgency.",
        ifPushedQ: "Could a farmer just use a weather app and a calculator?",
        ifPushedA:
          "Yes, if they know how to combine rain probability, drying days, PACS buffer, and loan due dates—PACS-Ready does that math in one tap-friendly screen.",
        whereInRepo: ["README.md", "lib/decide.ts"],
      },
      {
        id: "B2",
        question: "Isn't this just a calculator? Why use it if it doesn't fix the PACS system?",
        shortAnswer:
          "Yes, the core engine is a transparent rule calculator, and it cannot fix PACS procurement capacity, queues, or moisture meters. What it can fix is an avoidable bad trip: helping a farmer dry grain before travelling, check registration early, or see when a loan deadline forces a local sale.",
        deeperAnswer:
          "Every step is visible in the 'Show my numbers' panel so farmers and helpers can inspect the exact inputs, assumptions, and flags used. Being a clear, inspectable calculator is a feature here, not a flaw—farmers should never be asked to trust a black box with their harvest.",
        ifPushedQ: "What is the single biggest value if PACS still rejects the grain?",
        ifPushedA:
          "Reducing the chance of paying transport costs to haul clearly wet grain or unregistered grain to the centre in the first place.",
        whereInRepo: [
          "lib/decide.ts",
          "components/CheckTool.tsx",
          "components/AboutContent.tsx",
        ],
      },
    ],
  },
  {
    id: "C",
    title: "C. Product Behaviour",
    items: [
      {
        id: "C1",
        question: "Walk me through 4 real test cases using actual outputs from the app.",
        shortAnswer:
          "Case 1 (slightly damp, rain until Day 2, loan due in 10 days) returns DRY_THEN_PACS with daysNeeded=6. Case 2 (dry, registered) returns GO_TO_PACS_NOW with daysNeeded=2. Case 3 (loan due in 3 days vs daysNeeded=6) returns SELL_TO_TRADER. Case 4 (offline, wet, registration not sure) returns DRY_THEN_PACS prefixed with 'Confirm your PACS registration first' and flag WEATHER_UNAVAILABLE.",
        deeperAnswer:
          "Verified directly against decideHarvestAction in lib/decide.ts with config/rules.json: Case 1 outputs earliestFinishDay=4 and reasonLines 'Good drying weather starts from Day 2 and needs 2 day(s).' Case 2 outputs daysNeeded=2 (buffer only). Case 3 outputs SELL_TO_TRADER with gapPerQuintal=null because MSP is null. Case 4 sets dryingDaysUsed=4, firstGoodDayIndex=null, earliestFinishDay=4, and flags WEATHER_UNAVAILABLE + REGISTRATION_UNCONFIRMED.",
        ifPushedQ: "Why is gapPerQuintal null in Case 3 even when trader price is 1900?",
        ifPushedA:
          "Because config/rules.json has mspPerQuintal.paddy.value = null; we never compute a money gap from an unverified MSP.",
        whereInRepo: [
          "lib/decide.ts",
          "config/rules.json",
          "tests/decide.test.ts",
        ],
      },
      {
        id: "C2",
        question: "How do you get a moisture reading from 'dry / damp / wet'?",
        shortAnswer:
          "We do not measure moisture from touch. Tapping dry, slightly damp, or wet is only a simple planning signal that maps to assumed drying days (0, 2, or 4 days), while the PACS centre's own moisture meter always makes the final decision.",
        deeperAnswer:
          "If a farmer has an actual meter reading, they can enter optional moisturePercent (0-100). When both moisturePercent and rules.maxMoisturePercent[crop].value are non-null and moisture exceeds the limit, decideHarvestAction forces drying even if wetness was marked 'dry'. Currently maxMoisturePercent is null (unverified) in config/rules.json.",
        ifPushedQ: "Is there any 'cautious bias' if the farmer is unsure about moisture?",
        ifPushedA:
          "No—there is no 'not sure' wetness option in the code; 'not_sure' only exists for PACS registration, and there is no fresh-grain warning based on daysSinceHarvest.",
        whereInRepo: [
          "lib/decide.ts",
          "config/rules.json",
          "components/CheckTool.tsx",
        ],
      },
      {
        id: "C3",
        question: "Why do you ask about drying progress / why is there no harvest-date question?",
        shortAnswer:
          "Question 4 asks 'Has your grain been drying in the sun?' with three tap buttons: Not yet (0), 1-2 days (1), and 3+ days (3). We replaced the harvest-date picker so farmers do not have to type or pick calendar dates on a small phone.",
        deeperAnswer:
          "In components/CheckTool.tsx, SUN_DRYING_PRESETS sets daysSinceHarvest to 0, 1, or 3 and passes harvestDate: null. validateFarmerInput in lib/decide.ts still accepts an optional harvestDate string if passed programmatically, and inputsUsed records daysSinceHarvest for transparency in 'Show my numbers'.",
        ifPushedQ: "Does daysSinceHarvest change the dryingDaysUsed math right now?",
        ifPushedA:
          "No—right now decideHarvestAction records daysSinceHarvest in inputsUsed, while dryingDaysUsed comes from rules.assumptions.dryingDays[wetness].",
        whereInRepo: ["components/CheckTool.tsx", "lib/decide.ts"],
      },
      {
        id: "C4",
        question: "What does the app do if MSP or limits are unverified?",
        shortAnswer:
          "When MSP is null/unverified, the app hides all money difference figures (gapPerQuintal and totalGap stay null) and shows an 'unverified' badge. It never guesses or fabricates an official MSP or moisture limit.",
        deeperAnswer:
          "In lib/decide.ts, gapPerQuintal is only computed when both mspValue != null and traderPricePerQuintal != null. In CheckTool.tsx, when mspPerQuintal is null, an amber 'unverified' badge is shown next to 'Price comparison vs MSP' with a plain message explaining why the difference is hidden.",
        ifPushedQ: "What else is marked unverified?",
        ifPushedA:
          "All 5 items in the document checklist (Aadhaar, bank passbook, land/LPC receipt, PACS slip, mobile OTP) and maxMoisturePercent are also marked verified: false.",
        whereInRepo: [
          "config/rules.json",
          "lib/decide.ts",
          "components/CheckTool.tsx",
        ],
      },
      {
        id: "C5",
        question: "What is your disclaimer and why?",
        shortAnswer:
          "Every result shows the softer disclaimer: 'PACS-Ready helps you plan. It is not an official tool. The PACS centre's own meter and office make the final decision on moisture, rates and documents. Please confirm with your local PACS office before you travel.'",
        deeperAnswer:
          "In addition to the result card banner in CheckTool.tsx, buildSteps in lib/decide.ts always appends \"The PACS centre's own meter decides. This is an estimate.\" as the final step, and the footer, /check header, and /about page repeat the same boundary.",
        ifPushedQ: "Could the disclaimer scare farmers away from using it?",
        ifPushedA:
          "Being upfront that it is an estimate builds trust; pretending to be an official government guarantee would mislead farmers.",
        whereInRepo: [
          "components/CheckTool.tsx",
          "lib/decide.ts",
          "lib/i18n.ts",
          "components/FooterInfo.tsx",
        ],
      },
      {
        id: "C6",
        question: "How does the 'Show my numbers' panel work and why does it exist?",
        shortAnswer:
          "It is a collapsible <details> panel on every result that shows the exact crop, wetness, registration, assumed drying days, buffer days, total days needed, first good drying day, and active flags. It exists so any farmer, helper, or juror can verify how the answer was calculated.",
        deeperAnswer:
          "CheckTool.tsx renders result.inputsUsed, result.dryingDaysUsed, result.buffer, result.daysNeeded, result.firstGoodDayIndex, result.earliestFinishDay, and result.flags inside a native HTML <details> element, keeping the main result clean while keeping full math one tap away.",
        ifPushedQ: "Can the user share those numbers?",
        ifPushedA:
          "Yes, the 'Copy summary' button copies a plain-text summary from formatDecisionSummaryText to the clipboard.",
        whereInRepo: ["components/CheckTool.tsx", "lib/decide.ts"],
      },
    ],
  },
  {
    id: "D",
    title: "D. How the Decision Works",
    items: [
      {
        id: "D1",
        question: "Explain the decision engine rule by rule, in the real order from /lib.",
        shortAnswer:
          "First it checks if drying is needed (wetness != dry, or moisture > verified limit). Next it adds wait for first good drying day + drying days + 2-day PACS buffer to get daysNeeded. Then: if loanDueInDays < daysNeeded -> SELL_TO_TRADER; else if no drying needed -> GO_TO_PACS_NOW; else -> DRY_THEN_PACS.",
        deeperAnswer:
          "In lib/decide.ts (decideHarvestAction): (1) dryingNeeded = wetness !== 'dry' || moistureExceedsLimit. (2) resolvedFirstGoodDay = dryingNeeded ? (weather.firstGoodDayIndex ?? 0) : 0. (3) daysNeeded = resolvedFirstGoodDay + dryingDaysUsed + buffer. (4) If loanDueInDays != null && daysNeeded > loanDueInDays -> SELL_TO_TRADER; else if !dryingNeeded -> GO_TO_PACS_NOW; else -> DRY_THEN_PACS. (5) If pacsRegistered !== 'yes' and action !== 'SELL_TO_TRADER', prefix 'Confirm your PACS registration first'. (6) Append the moisture-meter estimate note.",
        ifPushedQ: "What if wetness is 'dry' but entered moisture % is above a verified limit?",
        ifPushedA:
          "dryingNeeded becomes true and dryingDaysUsed is raised to at least assumptions.dryingDays.slightly_damp (2 days).",
        whereInRepo: ["lib/decide.ts"],
      },
      {
        id: "D2",
        question: "Why rules and not AI for the decision?",
        shortAnswer:
          "Rules are deterministic, 100% unit-testable, and work offline with zero latency. A wrong or hallucinated recommendation could cost a farmer a wasted trip or a below-MSP distress sale, so AI is never allowed to make or change the decision.",
        deeperAnswer:
          "lib/decide.ts contains pure TypeScript functions with zero network or AI imports, verified by 11 Vitest tests in tests/decide.test.ts. Gemini is only used in POST /api/explain to rewrite the already-computed result into 3 short lines.",
        ifPushedQ: "When would you ever use ML in the decision?",
        ifPushedA:
          "Only if we had verified historical PACS queue times or moisture-drying curves to calibrate the parameters in rules.json—not to replace the transparent rules.",
        whereInRepo: ["lib/decide.ts", "tests/decide.test.ts", "app/api/explain/route.ts"],
      },
      {
        id: "D3",
        question: "Where do the drying-day and buffer numbers come from?",
        shortAnswer:
          "They are editable planning assumptions, not field-measured facts: 0 days for dry, 2 for slightly damp, 4 for wet, and 2 days for PACS queue/transport buffer. They live in config/rules.json and are flagged as ASSUMED_DRYING_DAYS and ASSUMED_PACS_BUFFER.",
        deeperAnswer:
          "config/rules.json defines assumptions.dryingDays ({ dry: 0, slightly_damp: 2, wet: 4 }), pacsBufferDays: 2, and goodDryingDay ({ maxRainProbabilityPercent: 25, maxRainMm: 1.0 }). Changing them requires editing one JSON file without touching code.",
        ifPushedQ: "How will you replace these assumptions with real data?",
        ifPushedA:
          "By measuring actual sun-drying times and PACS queue wait times during a district pilot and updating rules.json per season.",
        whereInRepo: ["config/rules.json", "lib/decide.ts"],
      },
      {
        id: "D4",
        question: "What if the farmer enters wrong or contradictory inputs? How are inputs validated?",
        shortAnswer:
          "validateFarmerInput checks every required and optional field before running the decision: invalid crops, missing district, negative loan days, or moisture outside 0-100% are rejected with a plain error message.",
        deeperAnswer:
          "In lib/decide.ts, validateFarmerInput validates crop ('paddy' | 'wheat'), wetness ('dry' | 'slightly_damp' | 'wet'), pacsRegistered ('yes' | 'no' | 'not_sure'), non-empty districtId, moisturePercent (0-100), daysSinceHarvest (>=0), loanAmount (>=0), loanDueInDays (>=0), traderPricePerQuintal (>0), and quantityQuintals (>0). CheckTool.tsx also checks that districtId exists in districts.json.",
        ifPushedQ: "What if someone says 'dry' but enters 28% moisture?",
        ifPushedA:
          "If a verified moisture limit is configured, moistureExceedsLimit overrides the 'dry' tap and recommends drying.",
        whereInRepo: ["lib/decide.ts", "components/CheckTool.tsx", "tests/decide.test.ts"],
      },
      {
        id: "D5",
        question: "What are the known failure cases and edge cases?",
        shortAnswer:
          "Three main edge cases: if all 7 forecast days are rainy, firstGoodDayIndex is null and the engine falls back to Day 0; if the user is offline with no cached weather, it still runs using WEATHER_UNAVAILABLE; and district centroids cannot capture hyper-local village rain.",
        deeperAnswer:
          "Also, if a farmer enters a high moisture % while maxMoisturePercent is null (unverified) and taps 'dry', the engine cannot override 'dry' because it has no verified limit to compare against. We surface this via UNVERIFIED_MOISTURE_LIMIT in flags.",
        ifPushedQ: "What if the user's browser blocks localStorage?",
        ifPushedA:
          "lib/weather.ts wraps localStorage access in try/catch and falls back cleanly to live fetch or 'unavailable' without crashing.",
        whereInRepo: ["lib/decide.ts", "lib/weather.ts"],
      },
    ],
  },
  {
    id: "E",
    title: "E. AI Usage",
    items: [
      {
        id: "E1",
        question: "Where exactly is AI used? Which model, endpoint, prompt, and guardrails?",
        shortAnswer:
          "AI is used only in POST /api/explain to rewrite the already-decided result into 3 short, easy-to-read lines in the user's selected language. The model name and API key come from server-only env vars GEMINI_MODEL and GEMINI_API_KEY.",
        deeperAnswer:
          "app/api/explain/route.ts calls Google's generativelanguage.googleapis.com/v1beta/models/{model}:generateContent with temperature 0.2, maxOutputTokens 220, and EXPLAIN_SYSTEM_PROMPT: 'Explain this decision in 3 short lines for a farmer with basic reading skills. Do not change the action, add numbers, or give advice beyond the data provided.'",
        ifPushedQ: "Which model is in .env.example?",
        ifPushedA: "gemini-3.5-flash-lite is listed as the example value for GEMINI_MODEL in .env.example.",
        whereInRepo: [
          "app/api/explain/route.ts",
          "lib/explain.ts",
          ".env.example",
        ],
      },
      {
        id: "E2",
        question: "Can the AI change the decision or invent numbers?",
        shortAnswer:
          "No—the action badge, steps, daysNeeded, and checklist come directly from the deterministic engine in the browser and are rendered before /api/explain even responds. The AI only supplies 3 summary lines, and the system prompt forbids changing the action or adding numbers.",
        deeperAnswer:
          "CheckTool.tsx computes decision = decideHarvestAction(...) synchronously first, sets result and initial reasonLines, and only then calls /api/explain. Even if Gemini returns malformed output, parseExplainLines rejects anything that does not yield 3 clean lines and falls back to decision.reasonLines.",
        ifPushedQ: "What if Gemini still slips an extra number into a line?",
        ifPushedA:
          "The action, days, and 'Show my numbers' panel remain strictly deterministic, and we can add a regex check in parseExplainLines as a next hardening step.",
        whereInRepo: [
          "components/CheckTool.tsx",
          "app/api/explain/route.ts",
          "lib/explain.ts",
        ],
      },
      {
        id: "E3",
        question: "What happens if Gemini is down, slow, or the user is offline?",
        shortAnswer:
          "The app still gives the full decision immediately. If offline, CheckTool skips /api/explain and shows the rule-based summary with an offline note; if Gemini takes over 8 seconds or errors, the server returns the rule-based reasonLines as a fallback.",
        deeperAnswer:
          "app/api/explain/route.ts uses AbortSignal.timeout(8000) and returns { lines: decision.reasonLines, source: 'fallback', note } on missing env vars, HTTP errors, invalid output, or timeouts.",
        ifPushedQ: "Does a Gemini outage break the 'Copy summary' button?",
        ifPushedA:
          "No—Copy summary formats the deterministic DecisionResult directly via formatDecisionSummaryText.",
        whereInRepo: ["app/api/explain/route.ts", "components/CheckTool.tsx"],
      },
      {
        id: "E4",
        question: "How do you handle hallucination, prompt injection, or abuse of /api/explain?",
        shortAnswer:
          "The route validates the structured DecisionResult schema, caps request size at 8,192 bytes, enforces an in-memory rate limit of 15 requests per 60 seconds per IP, and uses an 8-second timeout.",
        deeperAnswer:
          "validateExplainRequest in lib/explain.ts rejects non-objects, payloads > 8192 bytes, invalid action enums, or missing fields. checkRateLimit uses a 60s sliding window (15 req/IP). Note: in-memory rate limiting resets across serverless cold starts, which is a known MVP trade-off.",
        ifPushedQ: "Can a user type arbitrary prompt-injection text into /api/explain?",
        ifPushedA:
          "Only districtName is free text on the schema; numeric and enum fields are type-checked, and no raw farmer chat input exists.",
        whereInRepo: ["lib/explain.ts", "app/api/explain/route.ts"],
      },
      {
        id: "E5",
        question: "Which AI tools did you use to build this?",
        shortAnswer:
          "I built this solo starting from an empty repository using Antigravity with Gemini models to scaffold, build the logic/tests and UI in parallel, and write documentation. Every file and test was verified locally in git.",
        deeperAnswer:
          "Git history starts from root commit 8eb35f6 ('feat: scaffold project, config, decision engine, and unit tests') followed by 71ca99d, 6f33b6e, 23283a2, and 44cc711 in the same repo.",
        ifPushedQ: "How did you verify AI-generated code?",
        ifPushedA:
          "By running Vitest unit tests, TypeScript typechecking, Next.js production builds, and Lighthouse mobile audits after each change.",
        whereInRepo: [".git", "tests/decide.test.ts"],
      },
    ],
  },
  {
    id: "F",
    title: "F. Tech Stack and Architecture",
    items: [
      {
        id: "F1",
        question: "List every major library and version from package.json and why each was chosen.",
        shortAnswer:
          "Runtime dependencies are only Next.js (16.5.0), React (19.3.1), and React DOM (19.3.1), styled with Tailwind CSS (4.3.5), written in TypeScript (5.9.3), and tested with Vitest (3.2.7). Zero heavy UI libraries or weather SDKs were added.",
        deeperAnswer:
          "package.json specifies next ^16.1.0 (installed 16.5.0), react ^19.0.0 (19.3.1), react-dom ^19.0.0 (19.3.1), and devDependencies @tailwindcss/postcss ^4.0.0, tailwindcss ^4.0.0 (4.3.5), typescript ^5.7.0 (5.9.3), vitest ^3.0.0 (3.2.7), @types/node ^22.0.0, @types/react ^19.0.0, @types/react-dom ^19.0.0. Weather uses native fetch, and icons/UI use plain HTML + Tailwind.",
        ifPushedQ: "Why no component library like MUI or Radix?",
        ifPushedA:
          "Keeping zero third-party UI libraries minimizes JavaScript shipped to low-end phones.",
        whereInRepo: ["package.json", "package-lock.json"],
      },
      {
        id: "F2",
        question: "Draw the system architecture.",
        shortAnswer:
          "Static pages and the client-side decision engine run in the browser (cached by the service worker for offline use), Open-Meteo provides 7-day district rain forecasts cached in localStorage, and /api/explain optionally calls Gemini on the server.",
        deeperAnswer:
          "Architecture flow:\n```mermaid\nflowchart LR\n  User[\"Farmer Phone (Browser)\"] --> SW[\"Service Worker (public/sw.js)\"]\n  SW --> Pages[\"Next.js Static Pages (/, /check, /how-it-works, /faq, /about)\"]\n  User --> Engine[\"Decision Engine (lib/decide.ts)\"]\n  Config[\"config/rules.json + districts.json\"] --> Engine\n  User <--> Weather[\"Open-Meteo API + localStorage Cache (lib/weather.ts)\"]\n  User --> API[\"POST /api/explain (app/api/explain/route.ts)\"]\n  API --> Gemini[\"Google Gemini API (server-only env)\"]\n```",
        ifPushedQ: "Does /api/explain talk to Open-Meteo?",
        ifPushedA:
          "No—weather is fetched directly by the browser from Open-Meteo and cached in localStorage so it works offline.",
        whereInRepo: [
          "public/sw.js",
          "lib/decide.ts",
          "lib/weather.ts",
          "app/api/explain/route.ts",
        ],
      },
      {
        id: "F3",
        question: "Why Next.js and a web app instead of a native Android app?",
        shortAnswer:
          "A web app needs zero Play Store download or storage space, works on any smartphone via a link, supports Google Search (SEO), deploys in one step, and still works offline through a PWA service worker.",
        deeperAnswer:
          "Next.js App Router prerenders /, /check, /how-it-works, /faq, and /about as static HTML at build time, while keeping /api/explain as a serverless Route Handler for the Gemini API key.",
        ifPushedQ: "Can farmers still put an icon on their home screen?",
        ifPushedA:
          "Yes—public/manifest.webmanifest and the 192px/512px icons enable 'Add to Home Screen' installation.",
        whereInRepo: [
          "public/manifest.webmanifest",
          "public/sw.js",
          "app/layout.tsx",
        ],
      },
      {
        id: "F4",
        question: "Which parts run client-side vs server-side and why?",
        shortAnswer:
          "All 5 pages are statically prerendered on the server, the decision engine and Open-Meteo weather caching run client-side so checks work offline, and only /api/explain runs server-side to protect the Gemini API key.",
        deeperAnswer:
          "Client components (CheckTool, LanguageProvider, OfflineBanner, LargeTextToggle, SwRegister) handle interactive state, localStorage, and decideHarvestAction. Server routes handle static HTML, sitemap.xml, robots.txt, opengraph-image, and POST /api/explain.",
        ifPushedQ: "Why not run decideHarvestAction on the server?",
        ifPushedA:
          "If it ran on the server, farmers in low-signal fields could not get a decision offline.",
        whereInRepo: [
          "components/CheckTool.tsx",
          "app/api/explain/route.ts",
          "lib/decide.ts",
        ],
      },
      {
        id: "F5",
        question: "Where is data stored? Is anything saved or logged about the farmer?",
        shortAnswer:
          "Nothing is saved on our servers—there is no database, no login, and no analytics tracker. Only the last district weather forecast, large-text preference, and selected language are stored locally in the browser's localStorage.",
        deeperAnswer:
          "app/api/explain/route.ts does not write to disk or log request bodies. Browser localStorage uses keys pacs_ready_weather_v1_<districtId>, pacs-ready-large-text, and pacs-ready-language.",
        ifPushedQ: "What about server IP rate limiting?",
        ifPushedA:
          "checkRateLimit keeps recent timestamps per IP only in volatile process memory for 60 seconds and is never persisted.",
        whereInRepo: [
          "lib/weather.ts",
          "components/LargeTextToggle.tsx",
          "components/LanguageProvider.tsx",
          "lib/explain.ts",
        ],
      },
      {
        id: "F6",
        question: "How is weather fetched, how are the 38 districts mapped, and how often is it cached?",
        shortAnswer:
          "We map all 38 Bihar districts in config/districts.json using approximate district centroids (flagged approximate: true), fetch a 7-day daily rain forecast from Open-Meteo (5-second timeout), and cache the latest response per district in localStorage with an ISO timestamp.",
        deeperAnswer:
          "lib/weather.ts calls Open-Meteo with daily=precipitation_probability_max,precipitation_sum&forecast_days=7&timezone=Asia/Kolkata. On every online check, it fetches fresh data and overwrites localStorage; there is no fixed TTL expiry—if offline or timed out, it falls back to the last saved forecast and displays 'Weather last updated <timestamp> (cached)'.",
        ifPushedQ: "What is a 'good drying day' in code?",
        ifPushedA:
          "A day with precipitation_probability_max <= 25% and precipitation_sum <= 1.0 mm, configured in config/rules.json.",
        whereInRepo: ["config/districts.json", "config/rules.json", "lib/weather.ts"],
      },
      {
        id: "F7",
        question: "How big is the page/bundle on first load?",
        shortAnswer:
          "Lighthouse measured a total first-load transfer weight of 257,697 bytes (~251.7 KB) on / and 257,685 bytes (~251.6 KB) on /check. The entire .next/static folder on disk across all chunks is 956,071 bytes (~934 KB).",
        deeperAnswer:
          "Keeping zero UI component libraries, zero icon libraries, and system/Inter font swapping keeps initial transfer around ~252 KB on 3G/4G connections.",
        ifPushedQ: "Is that compressed or uncompressed?",
        ifPushedA:
          "257 KB is the total-byte-weight audit reported by Lighthouse on localhost HTTP transfer.",
        whereInRepo: ["package.json", ".next/static"],
      },
    ],
  },
  {
    id: "G",
    title: "G. Offline and Low-End Phones",
    items: [
      {
        id: "G1",
        question: "How does offline mode work exactly? What works offline and what does not?",
        shortAnswer:
          "After visiting once online, the service worker caches all 5 static pages and the app shell, and the decision engine runs 100% in the browser. Offline, farmers can still open /check, run decisions, and use cached weather; live Open-Meteo updates and Gemini AI summaries do not work offline.",
        deeperAnswer:
          "public/sw.js precaches /, /check, /how-it-works, /faq, /about, /manifest.webmanifest, and icons, uses network-first with cache fallback for page navigations, and skips /api/. OfflineBanner detects navigator.onLine and shows an offline notice; CheckTool falls back to getCachedWeather and rule-based reasonLines.",
        ifPushedQ: "What if the farmer never visited /check while online?",
        ifPushedA:
          "Because /check is in PRECACHE_URLS in sw.js, visiting any page online installs the service worker and precaches /check automatically.",
        whereInRepo: ["public/sw.js", "components/OfflineBanner.tsx", "components/CheckTool.tsx"],
      },
      {
        id: "G2",
        question: "How did you keep it light for basic phones?",
        shortAnswer:
          "Minimal dependencies (Next + React only), ~252 KB first-load transfer size, static HTML pages, no heavy images or animations, and tap-based inputs.",
        deeperAnswer:
          "All 5 main routes are statically prerendered (○ in next build), avoiding server rendering delays on slow connections.",
        ifPushedQ: "Why did / score 86 on Lighthouse mobile performance in the latest run?",
        ifPushedA:
          "On localhost without CDN compression/HTTP2, Lighthouse mobile CPU throttling can fluctuate around 86-93; /check scored 93 in the same run.",
        whereInRepo: ["package.json", "app/layout.tsx"],
      },
      {
        id: "G3",
        question: "How do you handle stale weather?",
        shortAnswer:
          "Whenever cached weather is used, the UI displays 'Weather last updated <date/time> (cached)' and adds the WEATHER_CACHED flag, so the user knows the forecast is not live. If no cache exists, it flags WEATHER_UNAVAILABLE.",
        deeperAnswer:
          "lib/weather.ts stores updatedAt as an ISO timestamp alongside the 7-day array and surfaces it directly in CheckTool.tsx.",
        ifPushedQ: "Do you block decisions if cached weather is 3 days old?",
        ifPushedA:
          "No, we still run the estimate and show the timestamp so the farmer is never locked out in the field, though adding a stale-age warning is a simple next step.",
        whereInRepo: ["lib/weather.ts", "components/CheckTool.tsx"],
      },
    ],
  },
  {
    id: "H",
    title: "H. SEO, Accessibility and Quality",
    items: [
      {
        id: "H1",
        question: "What SEO work did you do and why does an app need SEO?",
        shortAnswer:
          "Farmers and village helpers often search Google for 'Bihar PACS paddy moisture' before knowing an app exists. We added unique metadata, canonical URLs, Open Graph/Twitter tags, a generated OG image, sitemap.xml, robots.txt, and WebApplication + FAQPage JSON-LD.",
        deeperAnswer:
          "app/sitemap.ts lists /, /check, /how-it-works, /faq, and /about (excluding /api/* and /qa). app/robots.ts disallows /api/. app/page.tsx includes WebApplication JSON-LD and app/faq/page.tsx includes FAQPage JSON-LD matching the visible FAQ text. app/qa/page.tsx sets robots noindex.",
        ifPushedQ: "Do the JSON-LD schemas stay in sync with translated pages?",
        ifPushedA:
          "JSON-LD and metadata remain in English on SSR for search indexing, while the UI switches languages client-side.",
        whereInRepo: [
          "app/layout.tsx",
          "app/sitemap.ts",
          "app/robots.ts",
          "app/opengraph-image.tsx",
          "app/page.tsx",
          "app/faq/page.tsx",
        ],
      },
      {
        id: "H2",
        question: "What accessibility features are actually implemented?",
        shortAnswer:
          "Tap targets are >=48px, base font is >=16px, high-contrast colors (#14532d on #faf8f5/white), explicit labels/fieldsets on every input, a skip-to-content link, and a persistent Large Text toggle. Lighthouse Accessibility scored 100 on both / and /check.",
        deeperAnswer:
          "app/globals.css defines html.large-text scaling and 3px focus-visible outlines. LargeTextToggle persists pacs-ready-large-text in localStorage. CheckTool uses aria-pressed on toggle buttons and aria-live='polite' on the result panel.",
        ifPushedQ: "Is it screen-reader friendly?",
        ifPushedA:
          "Yes—semantic landmarks (<header>, <nav>, <main>, <footer>), single <h1> per page, <fieldset>/<legend>, and 100/100 Lighthouse Accessibility.",
        whereInRepo: [
          "app/globals.css",
          "app/layout.tsx",
          "components/LargeTextToggle.tsx",
          "components/CheckTool.tsx",
        ],
      },
      {
        id: "H3",
        question: "How many tests do you have, what do they cover, and do they pass?",
        shortAnswer:
          "We have 14 Vitest unit tests in tests/decide.test.ts, and all 14 pass. They cover wet + rain + no loan, dry + registered, loan due too soon, registration-first output + registration:<status> flags, PACS question ordering, missing MSP hiding money gaps, offline/unavailable weather fallback, summary text completeness, no unverified deadlines, and /api/explain validation + rate limiting.",
        deeperAnswer:
          "Running `npm test` (Vitest 3.2.7) executes 1 test file with 14 tests in ~2s, all passing after the latest commit.",
        ifPushedQ: "Do you have UI/end-to-end tests?",
        ifPushedA:
          "No automated Playwright/Cypress E2E suite yet—UI was verified via Next.js production builds and Lighthouse headless Chrome runs.",
        whereInRepo: ["tests/decide.test.ts", "vitest.config.ts"],
      },
      {
        id: "H4",
        question: "What are your real Lighthouse mobile scores?",
        shortAnswer:
          "On the latest Lighthouse mobile run: / scored Performance 86, Accessibility 100, Best Practices 100, SEO 100; /check scored Performance 93, Accessibility 100, Best Practices 100, SEO 100.",
        deeperAnswer:
          "Earlier in the build, / scored Performance 93; on the latest run after adding multi-language client wrappers, / scored 86 on localhost (4 points shy of the 90 target), while /check hit 93 and all Accessibility/SEO/Best Practices targets hit 100.",
        ifPushedQ: "Why did / drop to 86 on the latest run?",
        ifPushedA:
          "Because HomeHero and HomeBody became client components for live Bihar language switching plus localhost CPU variance; static server-side rendering with URL-based locale routes would restore >=90 reliably.",
        whereInRepo: ["components/HomeHero.tsx", "components/HomeBody.tsx"],
      },
    ],
  },
  {
    id: "I",
    title: "I. Security, Privacy and Ethics",
    items: [
      {
        id: "I1",
        question: "How is the Gemini API key protected?",
        shortAnswer:
          "GEMINI_API_KEY is read only inside the server-side Route Handler (app/api/explain/route.ts) from process.env without any NEXT_PUBLIC_ prefix, and .env* files are gitignored.",
        deeperAnswer:
          "Only .env.example (with an empty GEMINI_API_KEY=) is committed to git. Client components never see or call the Gemini endpoint directly.",
        ifPushedQ: "What happens if someone deploys without setting GEMINI_API_KEY?",
        ifPushedA:
          "The API route detects the missing key and returns the deterministic rule-based fallback cleanly with HTTP 200.",
        whereInRepo: ["app/api/explain/route.ts", ".env.example", ".gitignore"],
      },
      {
        id: "I2",
        question: "Do you collect personal data? Is there any logging?",
        shortAnswer:
          "No—we do not ask for name, phone, Aadhaar, or bank details, and we do not log or store farmer inputs on the server.",
        deeperAnswer:
          "Only language, text size, and district weather cache are stored in the user's own browser localStorage, as stated in the footer and /about page.",
        ifPushedQ: "Does Open-Meteo see the farmer's exact location?",
        ifPushedA:
          "No—only the approximate district centroid from config/districts.json is sent to Open-Meteo, never GPS coordinates.",
        whereInRepo: ["lib/weather.ts", "components/AboutContent.tsx", "config/districts.json"],
      },
      {
        id: "I3",
        question: "What if a farmer follows the advice and loses money?",
        shortAnswer:
          "PACS-Ready is a decision-support estimate, not official advice or a guarantee. Every result clearly states that the PACS centre's own moisture meter decides, and unverified MSPs are hidden rather than guessed.",
        deeperAnswer:
          "By surfacing assumptions in 'Show my numbers' and refusing to fabricate MSPs or moisture limits, we prevent false precision.",
        ifPushedQ: "Could this give unfair advantage to traders?",
        ifPushedA:
          "Actually the opposite: when MSP is verified, showing the exact ₹/quintal gap empowers the farmer in negotiations; and when loan due dates are tight, it helps them compare 2-3 traders instead of taking the first offer.",
        whereInRepo: ["lib/decide.ts", "components/CheckTool.tsx"],
      },
    ],
  },
  {
    id: "J",
    title: "J. Data and Verification",
    items: [
      {
        id: "J1",
        question: "Where do MSP, moisture limits, and the document checklist come from? What is verified?",
        shortAnswer:
          "Right now, MSP per quintal, max moisture %, and all 5 document checklist items in config/rules.json are marked verified: false (with null values for MSP and moisture). Only the 38 Bihar district names/centroids (approximate: true) and editable drying/buffer assumptions are populated.",
        deeperAnswer:
          "config/rules.json lists mspPerQuintal (paddy: null, wheat: null, verified: false), maxMoisturePercent (paddy: null, wheat: null, verified: false), and 5 checklist items (aadhaar, bank-passbook, land-receipt, pacs-slip, mobile-otp, all verified: false). Every unverified item carries a source_note.",
        ifPushedQ: "Why didn't you hardcode last year's MSP?",
        ifPushedA:
          "Because hardcoding an unverified or outdated MSP could mislead a farmer into miscalculating their price gap.",
        whereInRepo: ["config/rules.json", "config/districts.json"],
      },
      {
        id: "J2",
        question: "How would you keep numbers current and verify rules with a PACS office?",
        shortAnswer:
          "All rules live in one JSON file (config/rules.json), so updating seasonal MSP or moisture limits takes one edit. Verification means checking official Bihar Food & Consumer Protection / Cooperation Department circulars and confirming local document lists with 2-3 PACS managers before flipping verified: true.",
        deeperAnswer:
          "Each config entry already has a verified boolean and source_note field so we can track the exact circular or PACS office that confirmed each value.",
        ifPushedQ: "Could each district have different rules?",
        ifPushedA:
          "Yes—if local PACS practices vary, rules.json can be keyed by districtId without changing the UI.",
        whereInRepo: ["config/rules.json", "lib/types.ts"],
      },
    ],
  },
  {
    id: "K",
    title: "K. Impact and Honesty",
    items: [
      {
        id: "K1",
        question: "What impact can you prove today?",
        shortAnswer:
          "None measured in the field yet—this is a hackathon MVP. Today we can prove the software works (11 passing tests, offline PWA, ~252 KB load, 100 Accessibility/SEO). A small pilot would measure avoided wet-grain trips and farmer comprehension.",
        deeperAnswer:
          "Design goals are fewer rejected PACS trips and fewer uninformed distress sales. Measuring real impact requires tracking pre/post-pilot rejection rates with partner FPOs or PACS.",
        ifPushedQ: "What is your #1 metric in a pilot?",
        ifPushedA:
          "Percentage of participating farmers who dry damp grain before visiting PACS and pass the PACS moisture meter on their first trip.",
        whereInRepo: ["README.md", "tests/decide.test.ts"],
      },
      {
        id: "K2",
        question: "What would you do with another week? Another 6 months?",
        shortAnswer:
          "In one week: verify official Kharif/Rabi MSP, moisture limits, and district checklists with PACS offices, and translate dynamic reasonLines/steps into Hindi, Bhojpuri, Maithili, and Magahi. In 6 months: add voice/WhatsApp/SMS access, village-helper mode, and a PACS queue feedback loop.",
        deeperAnswer:
          "Right now, static UI labels and /api/explain support all 5 languages, while offline rule-based reasonLines/steps in lib/decide.ts are still English. Translating those templates and verifying rules.json are the highest-leverage next steps.",
        ifPushedQ: "Why didn't you add WhatsApp/SMS in the hackathon?",
        ifPushedA:
          "WhatsApp Business APIs require external approvals and paid gateways; a lightweight offline PWA was shippable and verifiable within hackathon time.",
        whereInRepo: ["lib/i18n.ts", "lib/decide.ts", "config/rules.json"],
      },
      {
        id: "K3",
        question: "Why is the UI only in English? (Or how are languages handled?)",
        shortAnswer:
          "Originally it was English-only for fast evaluation, and we then added a 5-language switcher in the header for English, Hindi, Bhojpuri, Maithili, and Magahi. All pages and form labels switch immediately, and Gemini explains results in the chosen language when online.",
        deeperAnswer:
          "lib/i18n.ts and lib/i18n-pages.ts translate the header, nav, offline banner, all 5 pages, and /check form/result labels. Note: offline rule-based reasonLines and steps in lib/decide.ts are still English and need template translations next.",
        ifPushedQ: "Does SEO break if the page is client-translated?",
        ifPushedA:
          "No—server-rendered HTML defaults to English (<html lang='en'>) so crawlers index clean content while users can switch locally.",
        whereInRepo: [
          "components/LanguageSelector.tsx",
          "lib/i18n.ts",
          "lib/i18n-pages.ts",
        ],
      },
      {
        id: "K4",
        question: "How would it scale to other states or crops, and what is the sustainability model?",
        shortAnswer:
          "Scaling to another state or crop is mostly adding district coordinates and verified rules in /config. As a free public-good tool with near-zero hosting cost, it can be sustained through FPOs, PACS federations, or agricultural NGOs.",
        deeperAnswer:
          "Static edge hosting + Open-Meteo (free non-commercial tier) + optional Gemini fallback means the app costs almost nothing to run even at high traffic.",
        ifPushedQ: "Would you charge farmers?",
        ifPushedA:
          "No—charging small farmers would defeat the purpose; institutional/NGO or state-level support is the realistic path.",
        whereInRepo: ["config/rules.json", "config/districts.json", "README.md"],
      },
    ],
  },
  {
    id: "L",
    title: "L. Hackathon Rules and Process",
    items: [
      {
        id: "L1",
        question: "Is it solo and not a prebuilt project? Which stage of the crop cycle does it target?",
        shortAnswer:
          "Yes, solo build started from an empty repository (5 commits on master starting at 8eb35f6). It targets the post-harvest selling stage—specifically the 1-to-7 day window between harvest and PACS delivery.",
        deeperAnswer:
          "Every commit in git log shows the progression from empty scaffold + unit tests to UI/PWA/SEO, sun-drying question refinement, and Bihar language support.",
        ifPushedQ: "What was hardest to build, and what did you cut?",
        ifPushedA:
          "Keeping honesty safeguards strict (hiding unverified MSP gaps while keeping the UX clear) took the most care; we cut user accounts, backend databases, and SMS to stay lightweight.",
        whereInRepo: [".git", "SPEC.md", "README.md"],
      },
    ],
  },
  {
    id: "M",
    title: "M. Demo Safety",
    items: [
      {
        id: "M1",
        question: "What is your backup plan if the live demo fails, and what are your 4 demo inputs?",
        shortAnswer:
          "Run the production build locally (`npm run build && npm run start`) on localhost:3000 so Wi-Fi is not needed, and keep pre-captured screenshots ready. Use 3-4 quick tap scenarios: (1) Unregistered (Wet + Patna + Not sure -> shows Step 1 registration lead above main action, max 4 steps, registration questions first), (2) Damp grain with loan due (Slightly damp + Loan due in 2 days -> SELL_TO_TRADER wins, payment questions first), (3) Dry and registered (GO_TO_PACS_NOW), (4) Toggle Offline in DevTools.",
        deeperAnswer:
          "60-second recovery script if live site fails: 'Let me switch to my local production build—because PACS-Ready is an offline-first PWA, the entire decision engine runs right here in the browser with zero network.' Then run Case 1 -> Case 3 -> toggle Offline.",
        ifPushedQ: "What if Gemini API key is not set during the demo?",
        ifPushedA:
          "The app automatically falls back to the 3-line rule summary and shows a clean note, so the demo never errors out.",
        whereInRepo: ["components/CheckTool.tsx", "public/sw.js"],
      },
    ],
  },
  {
    id: "N",
    title: "N. Hard 'Gotcha' Questions",
    items: [
      {
        id: "N1",
        question: "\"Your disclaimer says do not trust it — why use it?\"",
        shortAnswer:
          "It says 'estimate only, PACS meter decides'—not 'useless'. Just like a weather forecast or Google Maps ETA, an honest estimate helps you plan your trip and avoid hauling obviously wet grain to the centre.",
        deeperAnswer:
          "Pretending a phone screen can replace a calibrated moisture meter would be irresponsible. Telling farmers the truth about what the tool can and cannot check is why they can trust it.",
        ifPushedQ: "Isn't an estimate still risky?",
        ifPushedA:
          "Less risky than guessing blindly or paying tractor rent only to be turned away at the gate.",
        whereInRepo: ["components/CheckTool.tsx", "components/AboutContent.tsx"],
      },
      {
        id: "N2",
        question: "\"Farmers do not read English or use web apps.\"",
        shortAnswer:
          "Fair point—many small farmers prefer Hindi, Bhojpuri, Maithili, or Magahi, which is why we added a 5-language switcher right in the header and designed the form around large tap buttons instead of typing. It also works great for younger family members or CSC helpers assisting farmers.",
        deeperAnswer:
          "Tap targets are >=48px, Large Text mode enlarges everything, and the 5 Bihar languages cover the main regional scripts. Voice/IVR would be the next step for non-readers.",
        ifPushedQ: "What about offline rule-based result lines in Hindi?",
        ifPushedA:
          "Right now online AI translates the 3-line summary, and translating the offline fallback templates is our top next task.",
        whereInRepo: ["components/LanguageSelector.tsx", "lib/i18n.ts"],
      },
      {
        id: "N3",
        question: "\"This is just rules; where is the AI?\"",
        shortAnswer:
          "The AI is intentionally kept out of the decision math and used only in /api/explain to turn structured results into 3 simple, readable lines in the farmer's language. Using an LLM to guess dates or MSPs would be unsafe.",
        deeperAnswer:
          "Separating deterministic rules (lib/decide.ts) from plain-language explanation (app/api/explain/route.ts) gives us 100% predictability plus natural-language clarity.",
        ifPushedQ: "Why not just hardcode 3 template sentences?",
        ifPushedA:
          "Templates work great offline (and we use them as fallback!), while Gemini adapts phrasing naturally across all 5 Bihar languages.",
        whereInRepo: ["lib/decide.ts", "app/api/explain/route.ts"],
      },
      {
        id: "N4",
        question: "\"Your weather API could be wrong.\"",
        shortAnswer:
          "Yes—forecasts use approximate district centroids and village rain can differ. That is why we flag APPROXIMATE_DISTRICT_COORDS, show the exact weather update timestamp, and tell farmers to cover grain if rain starts.",
        deeperAnswer:
          "Weather is only one input (choosing firstGoodDayIndex). Even if Open-Meteo is wrong or offline, the farmer still sees the drying-day math in 'Show my numbers'.",
        ifPushedQ: "Can you use block-level coordinates later?",
        ifPushedA:
          "Yes—districts.json can be expanded to block centroids with no change to weather.ts.",
        whereInRepo: ["config/districts.json", "lib/weather.ts", "lib/decide.ts"],
      },
      {
        id: "N5",
        question: "\"You have not tested with real farmers\" / \"Bihar Krishi will build this next quarter.\"",
        shortAnswer:
          "True—we have not run a farmer pilot yet, which is why all unverified rules are flagged honestly. And if Bihar Krishi builds a similar feature, that is a win for farmers; our open config and pure TypeScript rules could plug into any state portal.",
        deeperAnswer:
          "Government portals move slowly and focus on registration forms; focused, offline-first decision tools are easy to adopt by FPOs and NGOs right away.",
        ifPushedQ: "What makes you confident farmers would use it?",
        ifPushedA:
          "We won't claim certainty before a pilot—testing with 20-30 farmers is our first step after the hackathon.",
        whereInRepo: ["config/rules.json", "README.md"],
      },
      {
        id: "N6",
        question: "\"How is this better than calling the PACS office?\" / \"Why believe your numbers?\"",
        shortAnswer:
          "A PACS office can tell you if they are open, but they cannot check 7-day rain forecasts against your loan due date or calculate your trader price gap. And you do not have to blindly believe our numbers—'Show my numbers' displays every input and assumption, and unverified MSPs are hidden.",
        deeperAnswer:
          "In fact, our first step when registration is unconfirmed is literally 'Confirm your PACS registration first'—PACS-Ready prepares the farmer before they call or travel.",
        ifPushedQ: "Can you prove the math is bug-free?",
        ifPushedA:
          "All 11 unit tests in tests/decide.test.ts pass and verify every branch of decideHarvestAction.",
        whereInRepo: ["lib/decide.ts", "components/CheckTool.tsx", "tests/decide.test.ts"],
      },
    ],
  },
];

export const MISMATCH_NOTES: string[] = [
  "UI Languages: The prompt asked 'Why is the UI only in English?', but the actual repo now includes a 5-language Bihar switcher (English, Hindi, Bhojpuri, Maithili, Magahi) in components/LanguageSelector.tsx, lib/i18n.ts, and lib/i18n-pages.ts. SEO metadata, JSON-LD, and offline rule-based reasonLines/steps in lib/decide.ts remain in English.",
  "Weather Forecast Days: Some UI copy in lib/i18n-pages.ts mentions a '5-day' rain forecast, whereas lib/weather.ts actually fetches forecast_days=7 (7 days) from Open-Meteo.",
  "Moisture 'not sure' & Fresh-Grain Warning: There is no 'not sure' option for grain wetness and no fresh-grain warning based on daysSinceHarvest in lib/decide.ts. 'not_sure' exists only for pacsRegistered.",
  "Question 4 Field: CheckTool.tsx asks 'Has your grain been drying in the sun?' (Not yet / 1-2 days / 3+ days) rather than a harvest-date picker.",
  "Lighthouse Mobile Performance: On the latest localhost run, /check scored 93 (meeting >=90), while / scored 86 (4 points below 90). Accessibility, Best Practices, and SEO all scored 100 on both routes.",
];
