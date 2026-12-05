"use client";

import { useState, type FormEvent } from "react";
import {
  decideHarvestAction,
  formatDecisionSummaryText,
  validateFarmerInput,
} from "@/lib/decide";
import { fetchDistrictWeather, getCachedWeather } from "@/lib/weather";
import rulesJson from "@/config/rules.json";
import districtsJson from "@/config/districts.json";
import type {
  ActionType,
  Crop,
  DecisionResult,
  District,
  ExplainResponse,
  PacsRegistration,
  RulesConfig,
  WeatherSummary,
  Wetness,
} from "@/lib/types";

const rules = rulesJson as RulesConfig;
const districts = districtsJson as District[];

const WETNESS_OPTIONS: Array<{
  value: Wetness;
  title: string;
  description: string;
}> = [
  {
    value: "dry",
    title: "Dry",
    description: "Feels dry and hard. Cracks cleanly when bitten.",
  },
  {
    value: "slightly_damp",
    title: "Slightly damp",
    description: "Feels cool or slightly soft. Needs a little sun.",
  },
  {
    value: "wet",
    title: "Wet",
    description: "Feels wet, sticky, or freshly rained on.",
  },
];

const HARVEST_DAY_PRESETS: Array<{ label: string; value: number }> = [
  { label: "Today", value: 0 },
  { label: "1–2 days", value: 1 },
  { label: "3+ days", value: 3 },
];

const REGISTRATION_OPTIONS: Array<{
  value: PacsRegistration;
  label: string;
}> = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
  { value: "not_sure", label: "Not sure" },
];

function getActionDisplay(action: ActionType): {
  title: string;
  badgeClass: string;
  borderClass: string;
} {
  switch (action) {
    case "GO_TO_PACS_NOW":
      return {
        title: "GO TO PACS NOW",
        badgeClass: "bg-[#14532d] text-white",
        borderClass: "border-[#14532d]",
      };
    case "DRY_THEN_PACS":
      return {
        title: "DRY FIRST, THEN PACS",
        badgeClass: "bg-amber-700 text-white",
        borderClass: "border-amber-600",
      };
    case "SELL_TO_TRADER":
      return {
        title: "CONSIDER SELLING TO TRADER",
        badgeClass: "bg-slate-800 text-white",
        borderClass: "border-slate-700",
      };
  }
}

function formatWeatherTimestamp(iso: string | null): string {
  if (!iso) return "Not available";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function parseOptionalFloat(raw: string): number | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const num = Number(trimmed);
  return Number.isFinite(num) ? num : null;
}

export default function CheckTool() {
  const [crop, setCrop] = useState<Crop>("paddy");
  const [districtId, setDistrictId] = useState<string>("");
  const [wetness, setWetness] = useState<Wetness>("slightly_damp");
  const [daysSinceHarvest, setDaysSinceHarvest] = useState<number | null>(1);
  const [harvestDate, setHarvestDate] = useState<string>("");
  const [moisturePercent, setMoisturePercent] = useState<string>("");
  const [pacsRegistered, setPacsRegistered] = useState<PacsRegistration>("yes");

  const [showOptional, setShowOptional] = useState<boolean>(false);
  const [loanAmount, setLoanAmount] = useState<string>("");
  const [loanDueInDays, setLoanDueInDays] = useState<string>("");
  const [traderPricePerQuintal, setTraderPricePerQuintal] = useState<string>("");
  const [quantityQuintals, setQuantityQuintals] = useState<string>("");

  const [formError, setFormError] = useState<string | null>(null);
  const [isChecking, setIsChecking] = useState<boolean>(false);
  const [weatherInfo, setWeatherInfo] = useState<WeatherSummary | null>(null);
  const [result, setResult] = useState<DecisionResult | null>(null);
  const [selectedDistrictName, setSelectedDistrictName] = useState<string>("");

  const [explainLines, setExplainLines] = useState<[string, string, string] | null>(null);
  const [explainNote, setExplainNote] = useState<string | null>(null);
  const [explainLoading, setExplainLoading] = useState<boolean>(false);

  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState<boolean>(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormError(null);
    setCopied(false);

    const rawInput = {
      crop,
      districtId,
      wetness,
      daysSinceHarvest: harvestDate ? null : daysSinceHarvest,
      harvestDate: harvestDate || null,
      moisturePercent: parseOptionalFloat(moisturePercent),
      pacsRegistered,
      loanAmount: parseOptionalFloat(loanAmount),
      loanDueInDays: parseOptionalFloat(loanDueInDays),
      traderPricePerQuintal: parseOptionalFloat(traderPricePerQuintal),
      quantityQuintals: parseOptionalFloat(quantityQuintals),
    };

    const validation = validateFarmerInput(rawInput);
    if (!validation.ok) {
      setFormError(validation.error);
      return;
    }

    const district = districts.find((d) => d.id === validation.data.districtId);
    if (!district) {
      setFormError("Please select a valid Bihar district.");
      return;
    }

    setIsChecking(true);
    setExplainLines(null);
    setExplainNote(null);

    let weather: WeatherSummary;
    const online = typeof navigator !== "undefined" ? navigator.onLine : true;

    if (!online) {
      const cached = getCachedWeather(district.id, rules);
      weather = cached ?? {
        days: [],
        firstGoodDayIndex: null,
        source: "unavailable",
        updatedAt: null,
        note: "You are offline and no saved weather was found for this district.",
      };
    } else {
      weather = await fetchDistrictWeather(district, rules);
    }

    const decision = decideHarvestAction(validation.data, rules, weather);
    setWeatherInfo(weather);
    setResult(decision);
    setSelectedDistrictName(district.name);
    setExplainLines(decision.reasonLines);
    setCheckedDocs({});
    setIsChecking(false);

    if (!online) {
      setExplainNote("Offline mode: showing rule-based summary.");
      return;
    }

    setExplainLoading(true);
    try {
      const res = await fetch("/api/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          decision,
          districtName: district.name,
        }),
      });

      if (!res.ok) {
        setExplainNote("Showing rule-based summary.");
        return;
      }

      const data = (await res.json()) as ExplainResponse;
      if (Array.isArray(data.lines) && data.lines.length === 3) {
        setExplainLines(data.lines);
      }
      if (data.source === "fallback") {
        setExplainNote(data.note || "Showing rule-based summary.");
      } else {
        setExplainNote(null);
      }
    } catch {
      setExplainNote("Showing rule-based summary.");
    } finally {
      setExplainLoading(false);
    }
  }

  async function handleCopySummary() {
    if (!result) return;
    const text = formatDecisionSummaryText(result, selectedDistrictName);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  }

  function toggleChecklistItem(id: string) {
    setCheckedDocs((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  }

  const actionDisplay = result ? getActionDisplay(result.action) : null;
  const hasUnverifiedChecklist =
    result?.checklist.some((item) => !item.verified) ?? false;

  return (
    <div className="space-y-8">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="bg-white border-2 border-slate-200 rounded-2xl p-5 sm:p-7 space-y-6 shadow-sm"
      >
        {/* 1. Crop */}
        <fieldset className="space-y-3">
          <legend className="text-lg font-bold text-slate-900">
            1. Which crop are you selling?
          </legend>
          <div className="grid grid-cols-2 gap-3">
            {(["paddy", "wheat"] as const).map((item) => {
              const active = crop === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCrop(item)}
                  aria-pressed={active}
                  className={`min-h-[52px] px-4 py-3 rounded-xl border-2 font-bold text-base capitalize transition-colors cursor-pointer ${
                    active
                      ? "bg-[#14532d] text-white border-[#14532d]"
                      : "bg-white text-slate-900 border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  {item === "paddy" ? "Paddy (Dhan)" : "Wheat (Gehu)"}
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* 2. District */}
        <div className="space-y-2">
          <label
            htmlFor="district-select"
            className="block text-lg font-bold text-slate-900"
          >
            2. Which district in Bihar?
          </label>
          <select
            id="district-select"
            value={districtId}
            onChange={(e) => setDistrictId(e.target.value)}
            required
            className="w-full min-h-[48px] px-4 py-2.5 rounded-xl border-2 border-slate-300 bg-white text-slate-900 text-base font-medium"
          >
            <option value="">-- Tap to choose your district --</option>
            {districts.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </div>

        {/* 3. Grain wetness */}
        <fieldset className="space-y-3">
          <legend className="text-lg font-bold text-slate-900">
            3. How does your grain feel right now?
          </legend>
          <div className="grid gap-3 sm:grid-cols-3">
            {WETNESS_OPTIONS.map((opt) => {
              const active = wetness === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setWetness(opt.value)}
                  aria-pressed={active}
                  className={`min-h-[72px] p-4 rounded-xl border-2 text-left transition-colors cursor-pointer space-y-1 ${
                    active
                      ? "bg-green-50 border-[#14532d] ring-2 ring-[#14532d]"
                      : "bg-white border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  <span className="block text-base font-bold text-slate-900">
                    {opt.title}
                  </span>
                  <span className="block text-sm text-slate-700">
                    {opt.description}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* 4. Harvest timing */}
        <fieldset className="space-y-3">
          <legend className="text-lg font-bold text-slate-900">
            4. When was it harvested?
          </legend>
          <div className="grid grid-cols-3 gap-3">
            {HARVEST_DAY_PRESETS.map((preset) => {
              const active = !harvestDate && daysSinceHarvest === preset.value;
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setHarvestDate("");
                    setDaysSinceHarvest(preset.value);
                  }}
                  aria-pressed={active}
                  className={`min-h-[48px] px-3 py-2 rounded-xl border-2 font-semibold text-base transition-colors cursor-pointer ${
                    active
                      ? "bg-[#14532d] text-white border-[#14532d]"
                      : "bg-white text-slate-900 border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
          <div className="pt-1">
            <label
              htmlFor="harvest-date"
              className="block text-sm font-medium text-slate-700 mb-1"
            >
              Or pick exact harvest date (optional)
            </label>
            <input
              id="harvest-date"
              type="date"
              value={harvestDate}
              onChange={(e) => setHarvestDate(e.target.value)}
              className="w-full sm:w-auto min-h-[48px] px-4 py-2 rounded-xl border-2 border-slate-300 bg-white text-slate-900 text-base"
            />
          </div>
        </fieldset>

        {/* 5. Optional moisture meter */}
        <div className="space-y-2">
          <label
            htmlFor="moisture-percent"
            className="block text-lg font-bold text-slate-900"
          >
            5. Moisture meter reading % (optional)
          </label>
          <input
            id="moisture-percent"
            type="number"
            inputMode="decimal"
            min={0}
            max={100}
            step="0.1"
            placeholder="Leave blank if you do not have a meter"
            value={moisturePercent}
            onChange={(e) => setMoisturePercent(e.target.value)}
            className="w-full min-h-[48px] px-4 py-2 rounded-xl border-2 border-slate-300 bg-white text-slate-900 text-base"
          />
        </div>

        {/* 6. PACS registration */}
        <fieldset className="space-y-3">
          <legend className="text-lg font-bold text-slate-900">
            6. Are you registered with PACS?
          </legend>
          <div className="grid grid-cols-3 gap-3">
            {REGISTRATION_OPTIONS.map((opt) => {
              const active = pacsRegistered === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setPacsRegistered(opt.value)}
                  aria-pressed={active}
                  className={`min-h-[48px] px-3 py-2 rounded-xl border-2 font-semibold text-base transition-colors cursor-pointer ${
                    active
                      ? "bg-[#14532d] text-white border-[#14532d]"
                      : "bg-white text-slate-900 border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* 7. Optional cash/loan & trader section */}
        <div className="border-t border-slate-200 pt-4">
          <button
            type="button"
            onClick={() => setShowOptional((prev) => !prev)}
            aria-expanded={showOptional}
            className="min-h-[48px] px-4 py-2 rounded-xl border-2 border-slate-300 bg-slate-50 text-slate-900 font-semibold text-base hover:bg-slate-100 transition-colors cursor-pointer"
          >
            {showOptional
              ? "Hide optional loan & trader price"
              : "+ Optional: Add loan due date & local trader price"}
          </button>

          {showOptional && (
            <div className="mt-4 grid gap-4 sm:grid-cols-2 bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div className="space-y-1">
                <label
                  htmlFor="loan-due-days"
                  className="block text-base font-semibold text-slate-900"
                >
                  Loan due in how many days?
                </label>
                <input
                  id="loan-due-days"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  placeholder="e.g. 3"
                  value={loanDueInDays}
                  onChange={(e) => setLoanDueInDays(e.target.value)}
                  className="w-full min-h-[48px] px-4 py-2 rounded-xl border-2 border-slate-300 bg-white text-slate-900 text-base"
                />
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="loan-amount"
                  className="block text-base font-semibold text-slate-900"
                >
                  Loan amount due (₹)
                </label>
                <input
                  id="loan-amount"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  placeholder="e.g. 15000"
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(e.target.value)}
                  className="w-full min-h-[48px] px-4 py-2 rounded-xl border-2 border-slate-300 bg-white text-slate-900 text-base"
                />
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="trader-price"
                  className="block text-base font-semibold text-slate-900"
                >
                  Local trader price (₹ per quintal)
                </label>
                <input
                  id="trader-price"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  placeholder="e.g. 1900"
                  value={traderPricePerQuintal}
                  onChange={(e) => setTraderPricePerQuintal(e.target.value)}
                  className="w-full min-h-[48px] px-4 py-2 rounded-xl border-2 border-slate-300 bg-white text-slate-900 text-base"
                />
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="quantity-quintals"
                  className="block text-base font-semibold text-slate-900"
                >
                  Grain quantity (quintals)
                </label>
                <input
                  id="quantity-quintals"
                  type="number"
                  inputMode="decimal"
                  min={0}
                  step="0.5"
                  placeholder="e.g. 12"
                  value={quantityQuintals}
                  onChange={(e) => setQuantityQuintals(e.target.value)}
                  className="w-full min-h-[48px] px-4 py-2 rounded-xl border-2 border-slate-300 bg-white text-slate-900 text-base"
                />
              </div>
            </div>
          )}
        </div>

        {formError && (
          <div
            role="alert"
            className="bg-red-50 border-2 border-red-400 text-red-900 rounded-xl p-4 font-semibold text-base"
          >
            {formError}
          </div>
        )}

        <button
          type="submit"
          disabled={isChecking}
          className="w-full min-h-[56px] px-6 py-3 rounded-xl bg-[#14532d] text-white font-bold text-lg hover:bg-green-800 disabled:opacity-60 transition-colors cursor-pointer shadow-sm"
        >
          {isChecking ? "Checking..." : "Check My Grain"}
        </button>
      </form>

      {/* Result Panel */}
      {result && actionDisplay && (
        <section
          aria-live="polite"
          aria-label="Your PACS-Ready result"
          className={`bg-white border-2 ${actionDisplay.borderClass} rounded-2xl p-5 sm:p-7 space-y-6 shadow-md`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span
              className={`inline-block px-4 py-2 rounded-xl font-extrabold text-base tracking-wide ${actionDisplay.badgeClass}`}
            >
              {actionDisplay.title}
            </span>
            <span className="text-sm font-medium text-slate-600">
              District: {selectedDistrictName}
            </span>
          </div>

          {/* 3-line explanation */}
          <div className="space-y-2 bg-[#faf8f5] p-4 rounded-xl border border-slate-200">
            {(explainLines ?? result.reasonLines).map((line, index) => (
              <p key={index} className="text-base font-medium text-slate-900">
                {line}
              </p>
            ))}
            {explainLoading && (
              <p className="text-sm text-slate-600">
                Checking clearer wording...
              </p>
            )}
            {explainNote && !explainLoading && (
              <p className="text-sm text-slate-600">{explainNote}</p>
            )}
          </div>

          {/* Weather timestamp */}
          {weatherInfo && (
            <div className="text-sm text-slate-700 bg-slate-50 px-4 py-3 rounded-xl border border-slate-200">
              <strong>Weather status:</strong>{" "}
              {weatherInfo.updatedAt
                ? `Weather last updated ${formatWeatherTimestamp(
                    weatherInfo.updatedAt
                  )} (${weatherInfo.source})`
                : "Weather unavailable — estimate uses grain condition and loan inputs only."}
            </div>
          )}

          {/* Step-by-step action list */}
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">
              What to do next
            </h2>
            <ol className="list-decimal pl-6 space-y-2 text-base text-slate-800">
              {result.steps.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
          </div>

          {/* Money gap vs MSP: ONLY shown when gapPerQuintal !== null */}
          <div className="border-t border-slate-200 pt-4 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-bold text-slate-900">
                Price comparison vs MSP
              </h2>
              {result.inputsUsed.mspPerQuintal === null && (
                <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-bold uppercase bg-amber-100 text-amber-950 border border-amber-400">
                  unverified
                </span>
              )}
            </div>

            {result.gapPerQuintal !== null ? (
              <div className="bg-green-50 border border-green-300 rounded-xl p-4 space-y-1">
                <p className="text-base font-semibold text-slate-900">
                  Estimated difference vs MSP: ₹{result.gapPerQuintal} per quintal
                </p>
                {result.totalGap !== null && (
                  <p className="text-base text-slate-800">
                    Estimated total difference for {result.inputsUsed.quantityQuintals} quintals: ₹
                    {result.totalGap}
                  </p>
                )}
              </div>
            ) : (
              <p className="text-base text-slate-700">
                {result.inputsUsed.mspPerQuintal === null
                  ? "Official MSP is not verified in this tool yet, so money difference vs MSP is hidden."
                  : "Enter a local trader price and quantity in the optional section to see the price difference."}
              </p>
            )}
          </div>

          {/* Document checklist */}
          <div className="border-t border-slate-200 pt-4 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-bold text-slate-900">
                Document checklist
              </h2>
              {hasUnverifiedChecklist && (
                <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-bold uppercase bg-amber-100 text-amber-950 border border-amber-400">
                  unverified
                </span>
              )}
            </div>
            <p className="text-sm text-slate-600">
              Confirm the exact list with your local PACS office before going.
            </p>
            <ul className="space-y-2">
              {result.checklist.map((item) => {
                const checked = Boolean(checkedDocs[item.id]);
                return (
                  <li key={item.id}>
                    <label className="flex items-center gap-3 min-h-[48px] px-3 py-2 rounded-xl border border-slate-200 bg-[#faf8f5] cursor-pointer hover:bg-slate-100">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleChecklistItem(item.id)}
                        className="w-5 h-5 accent-[#14532d] shrink-0"
                      />
                      <span
                        className={`text-base ${
                          checked ? "line-through text-slate-500" : "text-slate-900"
                        }`}
                      >
                        {item.label}
                      </span>
                      {!item.verified && (
                        <span className="ml-auto inline-block px-2 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-950 border border-amber-300">
                          unverified
                        </span>
                      )}
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Actions: Copy summary & Show my numbers */}
          <div className="border-t border-slate-200 pt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleCopySummary}
              className="min-h-[48px] px-5 py-2.5 rounded-xl border-2 border-[#14532d] bg-white text-[#14532d] font-bold text-base hover:bg-green-50 transition-colors cursor-pointer"
            >
              {copied ? "Copied!" : "Copy summary"}
            </button>
          </div>

          <details className="border border-slate-200 rounded-xl p-4 bg-slate-50">
            <summary className="min-h-[40px] flex items-center font-bold text-base text-slate-900 cursor-pointer">
              Show my numbers
            </summary>
            <div className="mt-3 space-y-2 text-sm text-slate-800">
              <p>
                <strong>Crop:</strong> {result.inputsUsed.crop} |{" "}
                <strong>Wetness:</strong> {result.inputsUsed.wetness} |{" "}
                <strong>Registered:</strong> {result.inputsUsed.pacsRegistered}
              </p>
              <p>
                <strong>Drying days assumed:</strong> {result.dryingDaysUsed} |{" "}
                <strong>PACS buffer days:</strong> {result.buffer} |{" "}
                <strong>Total days needed:</strong> {result.daysNeeded}
              </p>
              <p>
                <strong>First good drying day index:</strong>{" "}
                {result.firstGoodDayIndex !== null
                  ? `Day ${result.firstGoodDayIndex}`
                  : "None in forecast"}
                {" | "}
                <strong>Earliest finish day:</strong>{" "}
                {result.earliestFinishDay !== null
                  ? `Day ${result.earliestFinishDay}`
                  : "Not estimated"}
              </p>
              <p>
                <strong>Flags:</strong>{" "}
                {result.flags.length > 0 ? result.flags.join(", ") : "None"}
              </p>
            </div>
          </details>

          {/* Visible disclaimer on every result */}
          <p className="text-sm text-slate-700 bg-amber-50 border border-amber-300 rounded-xl p-4">
            <strong>Disclaimer:</strong> Estimate only. This is not official PACS, MSP, or government advice. Always confirm moisture limits, rates, and required documents with your local PACS office.
          </p>
        </section>
      )}
    </div>
  );
}
