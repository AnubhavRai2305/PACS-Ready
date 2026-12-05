import pacsQuestionsJson from "../config/pacs-questions.json";
import type {
  ActionType,
  Crop,
  DecisionFlag,
  DecisionInputsUsed,
  DecisionResult,
  FarmerInput,
  PacsQuestion,
  PacsRegistration,
  RulesConfig,
  WeatherSummary,
  Wetness,
} from "./types";

const DEFAULT_PACS_QUESTIONS = pacsQuestionsJson as PacsQuestion[];

const VALID_CROPS: readonly Crop[] = ["paddy", "wheat"];
const VALID_WETNESS: readonly Wetness[] = ["dry", "slightly_damp", "wet"];
const VALID_REGISTRATION: readonly PacsRegistration[] = ["yes", "no", "not_sure"];

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

interface NumberValidationOptions {
  min?: number;
  max?: number;
  exclusiveMin?: number;
}

function parseOptionalNumber(
  value: unknown,
  fieldName: string,
  options: NumberValidationOptions
): { ok: true; value: number | null } | { ok: false; error: string } {
  if (value === undefined || value === null || value === "") {
    return { ok: true, value: null };
  }
  if (typeof value !== "number" || !Number.isFinite(value)) {
    return { ok: false, error: `${fieldName} must be a valid number.` };
  }
  if (options.exclusiveMin !== undefined && value <= options.exclusiveMin) {
    return {
      ok: false,
      error: `${fieldName} must be greater than ${options.exclusiveMin}.`,
    };
  }
  if (options.min !== undefined && value < options.min) {
    return {
      ok: false,
      error: `${fieldName} must be at least ${options.min}.`,
    };
  }
  if (options.max !== undefined && value > options.max) {
    return {
      ok: false,
      error: `${fieldName} must be at most ${options.max}.`,
    };
  }
  return { ok: true, value };
}

/**
 * Validates raw farmer form input and returns a typed FarmerInput or error message.
 */
export function validateFarmerInput(
  raw: unknown
): { ok: true; data: FarmerInput } | { ok: false; error: string } {
  if (!isPlainObject(raw)) {
    return { ok: false, error: "Input must be an object." };
  }

  const crop = raw.crop;
  if (typeof crop !== "string" || !VALID_CROPS.includes(crop as Crop)) {
    return { ok: false, error: "Crop must be paddy or wheat." };
  }

  const wetness = raw.wetness;
  if (typeof wetness !== "string" || !VALID_WETNESS.includes(wetness as Wetness)) {
    return { ok: false, error: "Wetness must be dry, slightly_damp, or wet." };
  }

  const pacsRegistered = raw.pacsRegistered;
  if (
    typeof pacsRegistered !== "string" ||
    !VALID_REGISTRATION.includes(pacsRegistered as PacsRegistration)
  ) {
    return { ok: false, error: "PACS registration must be yes, no, or not_sure." };
  }

  if (typeof raw.districtId !== "string" || raw.districtId.trim().length === 0) {
    return { ok: false, error: "Please select a district." };
  }
  const districtId = raw.districtId.trim();

  let harvestDate: string | null = null;
  if (raw.harvestDate !== undefined && raw.harvestDate !== null && raw.harvestDate !== "") {
    if (typeof raw.harvestDate !== "string") {
      return { ok: false, error: "Harvest date must be a text string." };
    }
    harvestDate = raw.harvestDate.trim();
  }

  const moisture = parseOptionalNumber(raw.moisturePercent, "Moisture percent", {
    min: 0,
    max: 100,
  });
  if (!moisture.ok) return moisture;

  const daysSinceHarvest = parseOptionalNumber(
    raw.daysSinceHarvest,
    "Days since harvest",
    { min: 0 }
  );
  if (!daysSinceHarvest.ok) return daysSinceHarvest;

  const loanAmount = parseOptionalNumber(raw.loanAmount, "Loan amount", { min: 0 });
  if (!loanAmount.ok) return loanAmount;

  const loanDueInDays = parseOptionalNumber(
    raw.loanDueInDays,
    "Loan due in days",
    { min: 0 }
  );
  if (!loanDueInDays.ok) return loanDueInDays;

  const traderPrice = parseOptionalNumber(
    raw.traderPricePerQuintal,
    "Trader price per quintal",
    { exclusiveMin: 0 }
  );
  if (!traderPrice.ok) return traderPrice;

  const quantity = parseOptionalNumber(
    raw.quantityQuintals,
    "Quantity in quintals",
    { exclusiveMin: 0 }
  );
  if (!quantity.ok) return quantity;

  return {
    ok: true,
    data: {
      crop: crop as Crop,
      harvestDate,
      daysSinceHarvest: daysSinceHarvest.value,
      wetness: wetness as Wetness,
      moisturePercent: moisture.value,
      pacsRegistered: pacsRegistered as PacsRegistration,
      loanAmount: loanAmount.value,
      loanDueInDays: loanDueInDays.value,
      traderPricePerQuintal: traderPrice.value,
      quantityQuintals: quantity.value,
      districtId,
    },
  };
}

/**
 * Selects 3 to 5 generic PACS questions ordered by the farmer's situation.
 */
export function selectPacsQuestions(
  input: FarmerInput,
  action: ActionType,
  allQuestions: PacsQuestion[] = DEFAULT_PACS_QUESTIONS
): PacsQuestion[] {
  const priorityOrder: string[] = [];

  if (input.pacsRegistered !== "yes") {
    priorityOrder.push("registration");
  }
  if (input.wetness === "slightly_damp" || input.wetness === "wet") {
    priorityOrder.push("moisture");
  }
  if (input.loanDueInDays != null || action === "SELL_TO_TRADER") {
    priorityOrder.push("payment");
  }
  if (!priorityOrder.includes("moisture")) {
    priorityOrder.push("moisture");
  }
  if (!priorityOrder.includes("registration")) {
    priorityOrder.push("registration");
  }
  if (!priorityOrder.includes("payment")) {
    priorityOrder.push("payment");
  }
  priorityOrder.push("general");

  const ordered = [...allQuestions].sort((a, b) => {
    const rankA = priorityOrder.indexOf(a.category);
    const rankB = priorityOrder.indexOf(b.category);
    return (rankA === -1 ? 99 : rankA) - (rankB === -1 ? 99 : rankB);
  });

  const targetCount = Math.min(5, Math.max(3, ordered.length >= 4 ? 4 : ordered.length));
  return ordered.slice(0, targetCount).map((q) => ({ ...q }));
}

/**
 * Pure decision engine that determines the recommended harvest action for a farmer.
 */
export function decideHarvestAction(
  input: FarmerInput,
  rules: RulesConfig,
  weather: WeatherSummary,
  questions: PacsQuestion[] = DEFAULT_PACS_QUESTIONS
): DecisionResult {
  const mspEntry = rules.mspPerQuintal[input.crop];
  const moistureEntry = rules.maxMoisturePercent[input.crop];
  const maxMoisture = moistureEntry.value;
  const mspValue = mspEntry.value;

  const moistureExceedsLimit =
    input.moisturePercent != null &&
    maxMoisture != null &&
    input.moisturePercent > maxMoisture;

  const dryingNeeded = input.wetness !== "dry" || moistureExceedsLimit;

  const resolvedFirstGoodDay = dryingNeeded ? (weather.firstGoodDayIndex ?? 0) : 0;

  let dryingDaysUsed = rules.assumptions.dryingDays[input.wetness];
  if (dryingNeeded && input.wetness === "dry") {
    dryingDaysUsed = Math.max(
      dryingDaysUsed,
      rules.assumptions.dryingDays.slightly_damp
    );
  }

  const buffer = rules.assumptions.pacsBufferDays;
  const daysNeeded =
    (dryingNeeded ? resolvedFirstGoodDay : 0) + dryingDaysUsed + buffer;
  const earliestFinishDay = dryingNeeded
    ? resolvedFirstGoodDay + dryingDaysUsed
    : 0;

  let gapPerQuintal: number | null = null;
  let totalGap: number | null = null;
  if (mspValue != null && input.traderPricePerQuintal != null) {
    gapPerQuintal = mspValue - input.traderPricePerQuintal;
    totalGap =
      input.quantityQuintals != null
        ? gapPerQuintal * input.quantityQuintals
        : null;
  }

  let action: ActionType;
  if (input.loanDueInDays != null && daysNeeded > input.loanDueInDays) {
    action = "SELL_TO_TRADER";
  } else if (!dryingNeeded) {
    action = "GO_TO_PACS_NOW";
  } else {
    action = "DRY_THEN_PACS";
  }

  const reasonLines = buildReasonLines(action, {
    input,
    dryingNeeded,
    dryingDaysUsed,
    buffer,
    daysNeeded,
    resolvedFirstGoodDay,
    earliestFinishDay,
    maxMoisture,
    gapPerQuintal,
    weatherSource: weather.source,
  });

  const steps = buildSteps(action, {
    pacsRegistered: input.pacsRegistered,
    resolvedFirstGoodDay,
    earliestFinishDay,
  });

  const flags = buildFlags(input, rules, weather);

  const inputsUsed: DecisionInputsUsed = {
    crop: input.crop,
    districtId: input.districtId,
    wetness: input.wetness,
    moisturePercent: input.moisturePercent ?? null,
    pacsRegistered: input.pacsRegistered,
    daysSinceHarvest: input.daysSinceHarvest ?? null,
    loanAmount: input.loanAmount ?? null,
    loanDueInDays: input.loanDueInDays ?? null,
    traderPricePerQuintal: input.traderPricePerQuintal ?? null,
    quantityQuintals: input.quantityQuintals ?? null,
    mspPerQuintal: mspValue,
    maxMoisturePercent: maxMoisture,
    weatherSource: weather.source,
    weatherUpdatedAt: weather.updatedAt,
  };

  const questionsToAsk = selectPacsQuestions(input, action, questions);

  return {
    action,
    reasonLines,
    steps,
    daysNeeded,
    buffer,
    dryingDaysUsed,
    firstGoodDayIndex: weather.firstGoodDayIndex,
    earliestFinishDay,
    checklist: rules.checklist.map((item) => ({ ...item })),
    questionsToAsk,
    gapPerQuintal,
    totalGap,
    flags,
    inputsUsed,
  };
}

interface ReasonContext {
  input: FarmerInput;
  dryingNeeded: boolean;
  dryingDaysUsed: number;
  buffer: number;
  daysNeeded: number;
  resolvedFirstGoodDay: number;
  earliestFinishDay: number;
  maxMoisture: number | null;
  gapPerQuintal: number | null;
  weatherSource: WeatherSummary["source"];
}

function buildReasonLines(
  action: ActionType,
  ctx: ReasonContext
): [string, string, string] {
  if (action === "SELL_TO_TRADER") {
    const line1 = `Your loan is due in ${ctx.input.loanDueInDays} day(s), but PACS sale needs about ${ctx.daysNeeded} day(s).`;
    const line2 = ctx.dryingNeeded
      ? `Grain needs ${ctx.dryingDaysUsed} day(s) of drying plus ${ctx.buffer} day(s) PACS buffer.`
      : `PACS queue and transport still need about ${ctx.buffer} day(s) buffer.`;
    const line3 =
      ctx.gapPerQuintal != null
        ? `Trader price is Rs ${Math.abs(ctx.gapPerQuintal)} per quintal ${
            ctx.gapPerQuintal >= 0 ? "below" : "above"
          } the entered MSP.`
        : "Selling to a local trader can help you pay your loan on time.";
    return [line1, line2, line3];
  }

  if (action === "GO_TO_PACS_NOW") {
    const line1 = "Your grain looks dry enough to take to PACS now.";
    const line2 =
      ctx.maxMoisture != null && ctx.input.moisturePercent != null
        ? `Moisture ${ctx.input.moisturePercent}% is within the ${ctx.maxMoisture}% limit.`
        : `Allow about ${ctx.buffer} day(s) for PACS queue and transport.`;
    const line3 =
      ctx.input.loanDueInDays != null
        ? `You have ${ctx.input.loanDueInDays} day(s) before loan due date, which fits the ${ctx.daysNeeded}-day timeline.`
        : "Carry all required documents when you visit the PACS centre.";
    return [line1, line2, line3];
  }

  const line1 =
    ctx.weatherSource === "unavailable"
      ? `Your grain needs ${ctx.dryingDaysUsed} day(s) of drying before PACS.`
      : `Good drying weather starts from Day ${ctx.resolvedFirstGoodDay} and needs ${ctx.dryingDaysUsed} day(s).`;
  const line2 = `Drying is expected from Day ${ctx.resolvedFirstGoodDay} to Day ${ctx.earliestFinishDay}.`;
  const line3 = `With ${ctx.buffer} day(s) PACS buffer, total time needed is about ${ctx.daysNeeded} day(s).`;
  return [line1, line2, line3];
}

interface StepContext {
  pacsRegistered: PacsRegistration;
  resolvedFirstGoodDay: number;
  earliestFinishDay: number;
}

function buildSteps(action: ActionType, ctx: StepContext): string[] {
  const steps: string[] = [];

  if (action === "SELL_TO_TRADER") {
    steps.push("Check offers from 2 or 3 local traders today.");
    steps.push("Weigh your grain and get a written receipt.");
    steps.push("Pay your due loan on time to avoid penalty.");
  } else if (action === "GO_TO_PACS_NOW") {
    if (ctx.pacsRegistered !== "yes") {
      steps.push("Confirm your PACS registration first");
      steps.push("Pack dry grain in clean bags and bring your documents.");
      steps.push("Get your grain moisture tested at the PACS centre.");
    } else {
      steps.push("Pack your dry grain in clean bags.");
      steps.push("Take your documents and go to your PACS centre.");
      steps.push("Get your grain moisture tested at the PACS centre.");
    }
  } else {
    if (ctx.pacsRegistered !== "yes") {
      steps.push("Confirm your PACS registration first");
    }
    steps.push(
      `Spread grain thinly in sun starting Day ${ctx.resolvedFirstGoodDay} and cover it if rain starts.`
    );
    steps.push(
      `Take dried grain and documents to PACS around Day ${ctx.earliestFinishDay}.`
    );
  }

  steps.push("The PACS centre's own meter decides. This is an estimate.");
  return steps.slice(0, 4);
}

function buildFlags(
  input: FarmerInput,
  rules: RulesConfig,
  weather: WeatherSummary
): DecisionFlag[] {
  const flags: DecisionFlag[] = [];

  const mspEntry = rules.mspPerQuintal[input.crop];
  if (!mspEntry.verified || mspEntry.value == null) {
    flags.push("UNVERIFIED_MSP");
  }

  const moistureEntry = rules.maxMoisturePercent[input.crop];
  if (!moistureEntry.verified || moistureEntry.value == null) {
    flags.push("UNVERIFIED_MOISTURE_LIMIT");
  }

  if (rules.checklist.some((item) => !item.verified)) {
    flags.push("UNVERIFIED_CHECKLIST");
  }

  flags.push("ASSUMED_DRYING_DAYS");
  flags.push("ASSUMED_PACS_BUFFER");
  flags.push("APPROXIMATE_DISTRICT_COORDS");

  if (weather.source === "cached") {
    flags.push("WEATHER_CACHED");
  } else if (weather.source === "unavailable") {
    flags.push("WEATHER_UNAVAILABLE");
  }

  flags.push(`registration:${input.pacsRegistered}`);

  if (input.pacsRegistered !== "yes") {
    flags.push("REGISTRATION_UNCONFIRMED");
  }

  return flags;
}

const ACTION_LABELS: Record<ActionType, string> = {
  DRY_THEN_PACS: "Dry grain, then go to PACS",
  GO_TO_PACS_NOW: "Go to PACS now",
  SELL_TO_TRADER: "Sell to trader to pay loan on time",
};

/**
 * Formats a plain-text decision summary suitable for copying or sharing.
 */
export function formatDecisionSummaryText(
  result: DecisionResult,
  districtName: string,
  options?: { dateStr?: string; farmerName?: string }
): string {
  const dateStr = options?.dateStr ?? new Date().toISOString().slice(0, 10);
  const farmerName = options?.farmerName?.trim();

  const lines: string[] = [
    `PACS-Ready Summary (${districtName})`,
    `Date: ${dateStr}`,
  ];

  if (farmerName) {
    lines.push(`Farmer: ${farmerName}`);
  }

  lines.push(
    `Crop: ${result.inputsUsed.crop}`,
    `Grain feel: ${result.inputsUsed.wetness}`,
    `Registration status: ${result.inputsUsed.pacsRegistered}`,
    `Recommended action: ${ACTION_LABELS[result.action]}`,
    "",
    "Why:",
    ...result.reasonLines.map((line) => `- ${line}`),
    "",
    "Your next steps:",
    ...result.steps.map((step, index) => `${index + 1}. ${step}`),
    "",
    "Questions to ask your PACS:",
    ...result.questionsToAsk.map((q) => `- [ ] ${q.text}`),
    "",
    "Checklist:",
    ...result.checklist.map((item) => `- [ ] ${item.label}`)
  );

  if (result.gapPerQuintal != null) {
    lines.push("");
    lines.push(
      `Price difference vs entered MSP: Rs ${result.gapPerQuintal} per quintal`
    );
    if (result.totalGap != null) {
      lines.push(`Estimated total difference: Rs ${result.totalGap}`);
    }
  }

  lines.push("");
  lines.push(
    "PACS-Ready helps you plan. It is not an official tool. The PACS centre makes the final decision."
  );

  return lines.join("\n");
}
