export type Crop = "paddy" | "wheat";

export type Wetness = "dry" | "slightly_damp" | "wet";

export type PacsRegistration = "yes" | "no" | "not_sure";

export type ActionType = "DRY_THEN_PACS" | "GO_TO_PACS_NOW" | "SELL_TO_TRADER";

export interface VerifiedValue<T> {
  value: T | null;
  verified: boolean;
  source_note: string;
}

export interface ChecklistItem {
  id: string;
  label: string;
  verified: boolean;
  source_note: string;
}

export interface RulesConfig {
  mspPerQuintal: Record<Crop, VerifiedValue<number>>;
  maxMoisturePercent: Record<Crop, VerifiedValue<number>>;
  assumptions: {
    dryingDays: Record<Wetness, number>;
    pacsBufferDays: number;
    goodDryingDay: {
      maxRainProbabilityPercent: number;
      maxRainMm: number;
    };
    note: string;
  };
  checklist: ChecklistItem[];
}

export interface District {
  id: string;
  name: string;
  lat: number;
  lng: number;
  approximate: true;
}

export interface DailyForecast {
  date: string;
  rainProbabilityPercent: number;
  rainMm: number;
}

export type WeatherSource = "live" | "cached" | "unavailable";

export interface WeatherSummary {
  days: DailyForecast[];
  firstGoodDayIndex: number | null;
  source: WeatherSource;
  updatedAt: string | null;
  note?: string;
}

export interface FarmerInput {
  crop: Crop;
  harvestDate?: string | null;
  daysSinceHarvest?: number | null;
  wetness: Wetness;
  moisturePercent?: number | null;
  pacsRegistered: PacsRegistration;
  loanAmount?: number | null;
  loanDueInDays?: number | null;
  traderPricePerQuintal?: number | null;
  quantityQuintals?: number | null;
  districtId: string;
}

export type QuestionCategory = "registration" | "moisture" | "payment" | "general";

export interface PacsQuestion {
  id: string;
  category: QuestionCategory;
  text: string;
  verified: boolean;
  source_note: string;
}

export type DecisionFlag =
  | "UNVERIFIED_MSP"
  | "UNVERIFIED_MOISTURE_LIMIT"
  | "UNVERIFIED_CHECKLIST"
  | "ASSUMED_DRYING_DAYS"
  | "ASSUMED_PACS_BUFFER"
  | "APPROXIMATE_DISTRICT_COORDS"
  | "WEATHER_CACHED"
  | "WEATHER_UNAVAILABLE"
  | "REGISTRATION_UNCONFIRMED"
  | `registration:${PacsRegistration}`;

export interface DecisionInputsUsed {
  crop: Crop;
  districtId: string;
  wetness: Wetness;
  moisturePercent: number | null;
  pacsRegistered: PacsRegistration;
  daysSinceHarvest: number | null;
  loanAmount: number | null;
  loanDueInDays: number | null;
  traderPricePerQuintal: number | null;
  quantityQuintals: number | null;
  mspPerQuintal: number | null;
  maxMoisturePercent: number | null;
  weatherSource: WeatherSource;
  weatherUpdatedAt: string | null;
}

export interface DecisionResult {
  action: ActionType;
  reasonLines: [string, string, string];
  steps: string[];
  daysNeeded: number;
  buffer: number;
  dryingDaysUsed: number;
  firstGoodDayIndex: number | null;
  earliestFinishDay: number | null;
  checklist: ChecklistItem[];
  questionsToAsk: PacsQuestion[];
  gapPerQuintal: number | null;
  totalGap: number | null;
  flags: DecisionFlag[];
  inputsUsed: DecisionInputsUsed;
}

export interface ExplainRequest {
  decision: DecisionResult;
  districtName: string;
  language?: "en" | "hi" | "bho" | "mai" | "mag";
}

export interface ExplainResponse {
  lines: [string, string, string];
  source: "ai" | "fallback";
  note?: string;
}
