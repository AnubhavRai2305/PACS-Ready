import { describe, expect, it } from "vitest";
import rulesJson from "@/config/rules.json";
import districtsJson from "@/config/districts.json";
import pacsQuestionsJson from "@/config/pacs-questions.json";
import {
  decideHarvestAction,
  formatDecisionSummaryText,
  selectPacsQuestions,
  validateFarmerInput,
} from "@/lib/decide";
import {
  EXPLAIN_SYSTEM_PROMPT,
  checkRateLimit,
  parseExplainLines,
  validateExplainRequest,
} from "@/lib/explain";
import { findFirstGoodDryingDay, getCachedWeather } from "@/lib/weather";
import { getLanguageInstructionName, isValidLanguageCode } from "@/lib/i18n";
import type {
  District,
  FarmerInput,
  PacsQuestion,
  RulesConfig,
  WeatherSummary,
} from "@/lib/types";

const defaultRules = rulesJson as RulesConfig;
const districts = districtsJson as District[];
const pacsQuestions = pacsQuestionsJson as PacsQuestion[];

function makeBaseInput(overrides: Partial<FarmerInput> = {}): FarmerInput {
  return {
    crop: "paddy",
    wetness: "dry",
    pacsRegistered: "yes",
    districtId: "patna",
    ...overrides,
  };
}

function makeWeather(overrides: Partial<WeatherSummary> = {}): WeatherSummary {
  return {
    days: [
      { date: "2026-12-05", rainProbabilityPercent: 10, rainMm: 0 },
      { date: "2026-12-06", rainProbabilityPercent: 15, rainMm: 0 },
      { date: "2026-12-07", rainProbabilityPercent: 20, rainMm: 0.2 },
    ],
    firstGoodDayIndex: 0,
    source: "live",
    updatedAt: "2026-12-05T06:00:00.000Z",
    ...overrides,
  };
}

describe("config files", () => {
  it("loads 38 Bihar districts sorted alphabetically", () => {
    expect(districts).toHaveLength(38);
    const names = districts.map((d) => d.name);
    const sorted = [...names].sort((a, b) => a.localeCompare(b));
    expect(names).toEqual(sorted);
    expect(districts.every((d) => d.approximate === true)).toBe(true);
  });

  it("keeps unverified MSP, moisture limits, and checklist in rules.json", () => {
    expect(defaultRules.mspPerQuintal.paddy.value).toBeNull();
    expect(defaultRules.mspPerQuintal.paddy.verified).toBe(false);
    expect(defaultRules.maxMoisturePercent.wheat.value).toBeNull();
    expect(defaultRules.maxMoisturePercent.wheat.verified).toBe(false);
    expect(defaultRules.checklist.every((item) => item.verified === false)).toBe(
      true
    );
  });
});

describe("decideHarvestAction", () => {
  it("1. recommends DRY_THEN_PACS for wet grain with rain forecast (good day at index 2) and no loan", () => {
    const days = [
      { date: "2026-12-05", rainProbabilityPercent: 80, rainMm: 12 },
      { date: "2026-12-06", rainProbabilityPercent: 60, rainMm: 5 },
      { date: "2026-12-07", rainProbabilityPercent: 15, rainMm: 0 },
    ];
    const firstGood = findFirstGoodDryingDay(
      days,
      defaultRules.assumptions.goodDryingDay.maxRainProbabilityPercent,
      defaultRules.assumptions.goodDryingDay.maxRainMm
    );
    expect(firstGood).toBe(2);

    const weather = makeWeather({ days, firstGoodDayIndex: firstGood });
    const input = makeBaseInput({ wetness: "wet", pacsRegistered: "yes" });
    const result = decideHarvestAction(input, defaultRules, weather);

    expect(result.action).toBe("DRY_THEN_PACS");
    expect(result.firstGoodDayIndex).toBe(2);
    expect(result.dryingDaysUsed).toBe(4);
    expect(result.buffer).toBe(2);
    expect(result.earliestFinishDay).toBe(6);
    expect(result.daysNeeded).toBe(8);
    expect(result.reasonLines).toHaveLength(3);
    expect(result.steps.at(-1)).toBe(
      "The PACS centre's own meter decides. This is an estimate."
    );
  });

  it("2. recommends GO_TO_PACS_NOW for dry grain when registered", () => {
    const input = makeBaseInput({ wetness: "dry", pacsRegistered: "yes" });
    const result = decideHarvestAction(input, defaultRules, makeWeather());

    expect(result.action).toBe("GO_TO_PACS_NOW");
    expect(result.dryingDaysUsed).toBe(0);
    expect(result.earliestFinishDay).toBe(0);
    expect(result.daysNeeded).toBe(2);
    expect(result.steps[0]).not.toBe("Confirm your PACS registration first");
    expect(result.flags).not.toContain("REGISTRATION_UNCONFIRMED");
  });

  it("3. recommends SELL_TO_TRADER when loan is due too soon", () => {
    const input = makeBaseInput({
      wetness: "wet",
      loanDueInDays: 3,
    });
    const weather = makeWeather({ firstGoodDayIndex: 1 });
    const result = decideHarvestAction(input, defaultRules, weather);

    expect(result.daysNeeded).toBe(7); // 1 + 4 + 2
    expect(result.action).toBe("SELL_TO_TRADER");
    expect(result.steps[0]).not.toBe("Confirm your PACS registration first");
  });

  it("4. prefixes steps with registration check when pacsRegistered is no or not_sure", () => {
    const noReg = decideHarvestAction(
      makeBaseInput({ wetness: "dry", pacsRegistered: "no" }),
      defaultRules,
      makeWeather()
    );
    expect(noReg.action).toBe("GO_TO_PACS_NOW");
    expect(noReg.steps[0]).toBe("Confirm your PACS registration first");
    expect(noReg.flags).toContain("REGISTRATION_UNCONFIRMED");

    const notSure = decideHarvestAction(
      makeBaseInput({ wetness: "slightly_damp", pacsRegistered: "not_sure" }),
      defaultRules,
      makeWeather()
    );
    expect(notSure.action).toBe("DRY_THEN_PACS");
    expect(notSure.steps[0]).toBe("Confirm your PACS registration first");
    expect(notSure.flags).toContain("REGISTRATION_UNCONFIRMED");
  });

  it("5. hides money gap when MSP is null, and computes gap when MSP is provided", () => {
    const input = makeBaseInput({
      wetness: "wet",
      loanDueInDays: 2,
      traderPricePerQuintal: 1900,
      quantityQuintals: 25,
    });

    const withoutMsp = decideHarvestAction(input, defaultRules, makeWeather());
    expect(withoutMsp.action).toBe("SELL_TO_TRADER");
    expect(withoutMsp.gapPerQuintal).toBeNull();
    expect(withoutMsp.totalGap).toBeNull();
    expect(withoutMsp.flags).toContain("UNVERIFIED_MSP");

    const customRules: RulesConfig = {
      ...defaultRules,
      mspPerQuintal: {
        ...defaultRules.mspPerQuintal,
        paddy: {
          value: 2300,
          verified: true,
          source_note: "Test MSP",
        },
      },
    };

    const withMsp = decideHarvestAction(input, customRules, makeWeather());
    expect(withMsp.gapPerQuintal).toBe(400);
    expect(withMsp.totalGap).toBe(10000);
    expect(withMsp.flags).not.toContain("UNVERIFIED_MSP");
  });

  it("6. handles unavailable forecast fallback and sets WEATHER_UNAVAILABLE flag", () => {
    const unavailableWeather: WeatherSummary = {
      days: [],
      firstGoodDayIndex: null,
      source: "unavailable",
      updatedAt: null,
      note: "Offline",
    };

    const result = decideHarvestAction(
      makeBaseInput({ wetness: "slightly_damp" }),
      defaultRules,
      unavailableWeather
    );

    expect(result.action).toBe("DRY_THEN_PACS");
    expect(result.flags).toContain("WEATHER_UNAVAILABLE");
    expect(result.dryingDaysUsed).toBe(2);
    expect(result.daysNeeded).toBe(4); // 0 + 2 + 2
  });

  it("formats plain-text summary cleanly with all required sections", () => {
    const result = decideHarvestAction(
      makeBaseInput({ wetness: "dry", pacsRegistered: "not_sure" }),
      defaultRules,
      makeWeather()
    );
    const text = formatDecisionSummaryText(result, "Patna", {
      dateStr: "2026-12-05",
    });
    expect(text).toContain("PACS-Ready Summary (Patna)");
    expect(text).toContain("Date: 2026-12-05");
    expect(text).toContain("Crop: paddy");
    expect(text).toContain("Grain feel: dry");
    expect(text).toContain("Registration status: not_sure");
    expect(text).toContain("Go to PACS now");
    expect(text).toContain("Questions to ask your PACS:");
    expect(text).toContain("Checklist:");
    expect(text).toContain(
      "PACS-Ready helps you plan. It is not an official tool. The PACS centre makes the final decision."
    );
    for (const line of result.reasonLines) {
      expect(text).toContain(line);
    }
    for (const q of result.questionsToAsk) {
      expect(text).toContain(q.text);
    }
  });

  it("9. orders PACS questions by registration, moisture, and loan payment urgency", () => {
    expect(pacsQuestions.length).toBeGreaterThanOrEqual(5);
    expect(pacsQuestions.every((q) => q.verified === false)).toBe(true);

    const regFirst = selectPacsQuestions(
      makeBaseInput({ pacsRegistered: "no", wetness: "dry" }),
      "GO_TO_PACS_NOW",
      pacsQuestions
    );
    expect(regFirst.length).toBeGreaterThanOrEqual(3);
    expect(regFirst.length).toBeLessThanOrEqual(5);
    expect(regFirst[0].category).toBe("registration");

    const moistureFirst = selectPacsQuestions(
      makeBaseInput({ pacsRegistered: "yes", wetness: "wet" }),
      "DRY_THEN_PACS",
      pacsQuestions
    );
    expect(moistureFirst[0].category).toBe("moisture");

    const paymentFirst = selectPacsQuestions(
      makeBaseInput({ pacsRegistered: "yes", wetness: "dry", loanDueInDays: 1 }),
      "SELL_TO_TRADER",
      pacsQuestions
    );
    expect(paymentFirst[0].category).toBe("payment");
  });

  it("10. keeps loan override winning even when registration is no or not_sure, and adds registration flag", () => {
    const result = decideHarvestAction(
      makeBaseInput({
        wetness: "wet",
        pacsRegistered: "no",
        loanDueInDays: 2,
      }),
      defaultRules,
      makeWeather({ firstGoodDayIndex: 1 })
    );
    expect(result.action).toBe("SELL_TO_TRADER");
    expect(result.flags).toContain("registration:no");
    expect(result.flags).toContain("REGISTRATION_UNCONFIRMED");
    expect(result.steps.length).toBeLessThanOrEqual(4);
  });

  it("11. never emits unverified deadlines or official claims in outputs", () => {
    const cases = [
      makeBaseInput({ wetness: "dry", pacsRegistered: "no" }),
      makeBaseInput({ wetness: "wet", pacsRegistered: "not_sure" }),
      makeBaseInput({ wetness: "wet", pacsRegistered: "yes", loanDueInDays: 1 }),
    ];
    for (const input of cases) {
      const result = decideHarvestAction(input, defaultRules, makeWeather());
      expect(result.steps.length).toBeLessThanOrEqual(4);
      const summary = formatDecisionSummaryText(result, "Arwal").toLowerCase();
      expect(summary).not.toContain("last date");
      expect(summary).not.toContain("portal");
      expect(summary).not.toContain("guaranteed");
    }
  });
});

describe("validateFarmerInput", () => {
  it("7. rejects invalid crop, negative numbers, missing districtId, and out-of-range moisture", () => {
    const invalidCrop = validateFarmerInput({
      crop: "maize",
      wetness: "dry",
      pacsRegistered: "yes",
      districtId: "patna",
    });
    expect(invalidCrop.ok).toBe(false);

    const missingDistrict = validateFarmerInput({
      crop: "paddy",
      wetness: "dry",
      pacsRegistered: "yes",
      districtId: "   ",
    });
    expect(missingDistrict.ok).toBe(false);

    const negativeLoan = validateFarmerInput({
      crop: "paddy",
      wetness: "dry",
      pacsRegistered: "yes",
      districtId: "patna",
      loanDueInDays: -1,
    });
    expect(negativeLoan.ok).toBe(false);

    const badMoisture = validateFarmerInput({
      crop: "wheat",
      wetness: "dry",
      pacsRegistered: "yes",
      districtId: "patna",
      moisturePercent: 105,
    });
    expect(badMoisture.ok).toBe(false);

    const valid = validateFarmerInput({
      crop: "wheat",
      wetness: "slightly_damp",
      pacsRegistered: "not_sure",
      districtId: "gaya",
      moisturePercent: 18,
      traderPricePerQuintal: 2100,
    });
    expect(valid.ok).toBe(true);
  });
});

describe("explain helpers", () => {
  it("8. validates explain requests, enforces rate limit, and parses 3 lines", () => {
    expect(EXPLAIN_SYSTEM_PROMPT.length).toBeGreaterThan(20);

    const sampleDecision = decideHarvestAction(
      makeBaseInput(),
      defaultRules,
      makeWeather()
    );

    const validReq = validateExplainRequest({
      districtName: "Patna",
      decision: sampleDecision,
    });
    expect(validReq.ok).toBe(true);

    const oversizedReq = validateExplainRequest(
      {
        districtName: "Patna",
        decision: sampleDecision,
      },
      50
    );
    expect(oversizedReq.ok).toBe(false);

    const badReq = validateExplainRequest({ districtName: "" });
    expect(badReq.ok).toBe(false);

    const clientKey = "test-client-rate-limit";
    expect(checkRateLimit(clientKey, 2, 60_000)).toBe(true);
    expect(checkRateLimit(clientKey, 2, 60_000)).toBe(true);
    expect(checkRateLimit(clientKey, 2, 60_000)).toBe(false);

    const parsed = parseExplainLines("1. First line.\n2. Second line.\n3. Third line.");
    expect(parsed).toEqual(["First line.", "Second line.", "Third line."]);
    expect(parseExplainLines("Only one line")).toBeNull();
  });

  it("12. overrides dry feel when verified moisture limit is exceeded, and handles all-rainy forecasts", () => {
    const verifiedMoistureRules: RulesConfig = {
      ...defaultRules,
      maxMoisturePercent: {
        ...defaultRules.maxMoisturePercent,
        paddy: { value: 17, verified: true, source_note: "Test moisture limit" },
      },
    };
    const overMoisture = decideHarvestAction(
      makeBaseInput({ wetness: "dry", moisturePercent: 19.5 }),
      verifiedMoistureRules,
      makeWeather({ firstGoodDayIndex: 0 })
    );
    expect(overMoisture.action).toBe("DRY_THEN_PACS");
    expect(overMoisture.dryingDaysUsed).toBe(2);

    const allRainyDays = [
      { date: "2026-12-05", rainProbabilityPercent: 90, rainMm: 10 },
      { date: "2026-12-06", rainProbabilityPercent: 80, rainMm: 5 },
    ];
    expect(findFirstGoodDryingDay(allRainyDays, 25, 1.0)).toBeNull();
    expect(getCachedWeather("patna", defaultRules)).toBeNull();
  });

  it("13. validates Bihar language codes and instruction names", () => {
    expect(isValidLanguageCode("hi")).toBe(true);
    expect(isValidLanguageCode("bho")).toBe(true);
    expect(isValidLanguageCode("mai")).toBe(true);
    expect(isValidLanguageCode("mag")).toBe(true);
    expect(isValidLanguageCode("fr")).toBe(false);
    expect(getLanguageInstructionName("bho")).toContain("Bhojpuri");
  });
});
