"use client";

import { useState, type FormEvent } from "react";
import {
  decideHarvestAction,
  formatDecisionSummaryText,
  validateFarmerInput,
} from "@/lib/decide";
import { fetchDistrictWeather, getCachedWeather } from "@/lib/weather";
import { useLanguage } from "@/components/LanguageProvider";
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

const SUN_DRYING_PRESETS: Array<{ label: string; value: number }> = [
  { label: "Not yet", value: 0 },
  { label: "1-2 days", value: 1 },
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
  const { lang, t } = useLanguage();
  const [crop, setCrop] = useState<Crop>("paddy");
  const [districtId, setDistrictId] = useState<string>("");
  const [wetness, setWetness] = useState<Wetness>("slightly_damp");
  const [daysSinceHarvest, setDaysSinceHarvest] = useState<number | null>(0);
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
      daysSinceHarvest,
      harvestDate: null,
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
          language: lang,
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
            {t.check.q1Crop}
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
                  {item === "paddy" ? t.check.paddy : t.check.wheat}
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
            {t.check.q2District}
          </label>
          <select
            id="district-select"
            value={districtId}
            onChange={(e) => setDistrictId(e.target.value)}
            required
            className="w-full min-h-[48px] px-4 py-2.5 rounded-xl border-2 border-slate-300 bg-white text-slate-900 text-base font-medium"
          >
            <option value="">{t.check.selectDistrict}</option>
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
            {t.check.q3Wetness}
          </legend>
          <div className="grid gap-3 sm:grid-cols-3">
            {WETNESS_OPTIONS.map((opt) => {
              const active = wetness === opt.value;
              const title =
                opt.value === "dry"
                  ? t.check.wetness.dryTitle
                  : opt.value === "slightly_damp"
                  ? t.check.wetness.slightlyDampTitle
                  : t.check.wetness.wetTitle;
              const desc =
                opt.value === "dry"
                  ? t.check.wetness.dryDesc
                  : opt.value === "slightly_damp"
                  ? t.check.wetness.slightlyDampDesc
                  : t.check.wetness.wetDesc;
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
                    {title}
                  </span>
                  <span className="block text-sm text-slate-700">
                    {desc}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* 4. Sun drying progress */}
        <fieldset className="space-y-3">
          <legend className="text-lg font-bold text-slate-900">
            {t.check.q4SunDrying}
          </legend>
          <div className="grid grid-cols-3 gap-3">
            {SUN_DRYING_PRESETS.map((preset) => {
              const active = daysSinceHarvest === preset.value;
              const label =
                preset.value === 0
                  ? t.check.sunNotYet
                  : preset.value === 1
                  ? t.check.sun1to2
                  : t.check.sun3plus;
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setDaysSinceHarvest(preset.value)}
                  aria-pressed={active}
                  className={`min-h-[48px] px-3 py-2 rounded-xl border-2 font-semibold text-base transition-colors cursor-pointer ${
                    active
                      ? "bg-[#14532d] text-white border-[#14532d]"
                      : "bg-white text-slate-900 border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* 5. Optional moisture meter */}
        <div className="space-y-2">
          <label
            htmlFor="moisture-percent"
            className="block text-lg font-bold text-slate-900"
          >
            {t.check.q5Moisture}
          </label>
          <input
            id="moisture-percent"
            type="number"
            inputMode="decimal"
            min={0}
            max={100}
            step="0.1"
            placeholder={t.check.moisturePlaceholder}
            value={moisturePercent}
            onChange={(e) => setMoisturePercent(e.target.value)}
            className="w-full min-h-[48px] px-4 py-2 rounded-xl border-2 border-slate-300 bg-white text-slate-900 text-base"
          />
        </div>

        {/* 6. PACS registration */}
        <fieldset className="space-y-3">
          <legend className="text-lg font-bold text-slate-900">
            {t.check.q6Registered}
          </legend>
          <div className="grid grid-cols-3 gap-3">
            {REGISTRATION_OPTIONS.map((opt) => {
              const active = pacsRegistered === opt.value;
              const label =
                opt.value === "yes"
                  ? t.check.yes
                  : opt.value === "no"
                  ? t.check.no
                  : t.check.notSure;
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
                  {label}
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
            {showOptional ? `- ${t.check.optionalToggle}` : `+ ${t.check.optionalToggle}`}
          </button>

          {showOptional && (
            <div className="mt-4 grid gap-4 sm:grid-cols-2 bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div className="space-y-1">
                <label
                  htmlFor="loan-due-days"
                  className="block text-base font-semibold text-slate-900"
                >
                  {t.check.loanDueInDays}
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
                  {t.check.loanAmount}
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
                  {t.check.traderPrice}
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
                  {t.check.quantity}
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
          {isChecking ? t.check.checking : t.check.submit}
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
              {t.check.actionTitles[result.action]}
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
              {t.check.stepsHeading}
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
                {t.check.checklistHeading}
              </h2>
              {hasUnverifiedChecklist && (
                <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-bold uppercase bg-amber-100 text-amber-950 border border-amber-400">
                  {t.check.unverifiedBadge}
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
                          {t.check.unverifiedBadge}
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
              {copied ? t.check.copied : t.check.copySummary}
            </button>
          </div>

          <details className="border border-slate-200 rounded-xl p-4 bg-slate-50">
            <summary className="min-h-[40px] flex items-center font-bold text-base text-slate-900 cursor-pointer">
              {t.check.showMyNumbers}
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
            {t.check.disclaimer}
          </p>
        </section>
      )}
    </div>
  );
}
