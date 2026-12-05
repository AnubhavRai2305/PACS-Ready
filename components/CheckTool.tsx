"use client";

import { useState, type FormEvent } from "react";
import {
  decideHarvestAction,
  formatDecisionSummaryText,
  validateFarmerInput,
} from "@/lib/decide";
import { fetchDistrictWeather, getCachedWeather } from "@/lib/weather";
import { useLanguage } from "@/components/LanguageProvider";
import { PAGE_TRANSLATIONS } from "@/lib/i18n-pages";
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
  const cp = PAGE_TRANSLATIONS[lang].checkPage;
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
  const [checkedQuestions, setCheckedQuestions] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState<boolean>(false);

  const [helperMode, setHelperMode] = useState<boolean>(false);
  const [farmerName, setFarmerName] = useState<string>("");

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
    setCheckedQuestions({});
    setIsChecking(false);

    if (!online) {
      setExplainNote(cp.offlineRuleSummary);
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
        setExplainNote(cp.ruleSummaryNote);
        return;
      }

      const data = (await res.json()) as ExplainResponse;
      if (Array.isArray(data.lines) && data.lines.length === 3) {
        setExplainLines(data.lines);
      }
      if (data.source === "fallback") {
        setExplainNote(data.note || cp.ruleSummaryNote);
      } else {
        setExplainNote(null);
      }
    } catch {
      setExplainNote(cp.ruleSummaryNote);
    } finally {
      setExplainLoading(false);
    }
  }

  async function copyTextToClipboard(text: string): Promise<boolean> {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // Fallback below for mobile webviews / older browsers.
    }
    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(textarea);
      return ok;
    } catch {
      return false;
    }
  }

  async function handleCopySummary() {
    if (!result) return;
    const text = formatDecisionSummaryText(result, selectedDistrictName, {
      farmerName: helperMode ? farmerName : undefined,
    });
    const ok = await copyTextToClipboard(text);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  }

  async function handleShareSummary() {
    if (!result) return;
    const text = formatDecisionSummaryText(result, selectedDistrictName, {
      farmerName: helperMode ? farmerName : undefined,
    });
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: "PACS-Ready Summary",
          text,
        });
        return;
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }
      }
    }
    await handleCopySummary();
  }

  function handleResetForAnotherFarmer() {
    setCrop("paddy");
    setDistrictId("");
    setWetness("slightly_damp");
    setDaysSinceHarvest(0);
    setMoisturePercent("");
    setPacsRegistered("yes");
    setShowOptional(false);
    setLoanAmount("");
    setLoanDueInDays("");
    setTraderPricePerQuintal("");
    setQuantityQuintals("");
    setFarmerName("");
    setFormError(null);
    setResult(null);
    setWeatherInfo(null);
    setExplainLines(null);
    setExplainNote(null);
    setCheckedDocs({});
    setCheckedQuestions({});
    setCopied(false);
  }

  function toggleChecklistItem(id: string) {
    setCheckedDocs((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  }

  function toggleQuestionItem(id: string) {
    setCheckedQuestions((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  }

  const actionDisplay = result ? getActionDisplay(result.action) : null;
  const hasUnverifiedChecklist =
    result?.checklist.some((item) => !item.verified) ?? false;

  return (
    <div className="space-y-8">
      {/* Optional Helper Mode */}
      <div className="bg-white border-2 border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setHelperMode((prev) => !prev)}
            aria-pressed={helperMode}
            className={`min-h-[48px] px-4 py-2 rounded-xl border-2 font-semibold text-base transition-colors cursor-pointer ${
              helperMode
                ? "bg-[#14532d] text-white border-[#14532d]"
                : "bg-slate-50 text-slate-900 border-slate-300 hover:bg-slate-100"
            }`}
          >
            {t.check.helperToggle}
          </button>

          {helperMode && (
            <button
              type="button"
              onClick={handleResetForAnotherFarmer}
              className="min-h-[48px] px-4 py-2 rounded-xl border-2 border-[#14532d] bg-white text-[#14532d] font-bold text-base hover:bg-green-50 cursor-pointer"
            >
              {t.check.checkAnotherFarmer}
            </button>
          )}
        </div>

        {helperMode && (
          <div className="space-y-2 pt-1">
            <label
              htmlFor="helper-farmer-name"
              className="block text-base font-semibold text-slate-900"
            >
              {t.check.helperNameLabel}
            </label>
            <input
              id="helper-farmer-name"
              type="text"
              value={farmerName}
              onChange={(e) => setFarmerName(e.target.value)}
              placeholder={t.check.helperNamePlaceholder}
              className="w-full min-h-[48px] px-4 py-2 rounded-xl border-2 border-slate-300 bg-white text-slate-900 text-base"
            />
            <p className="text-sm text-slate-600">{t.check.helperPrivacyNote}</p>
          </div>
        )}
      </div>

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
          {/* Registration first lead (when not registered/not sure and loan override did not win) */}
          {result.inputsUsed.pacsRegistered !== "yes" &&
            result.action !== "SELL_TO_TRADER" && (
              <div
                role="status"
                className="bg-amber-50 border-2 border-amber-400 rounded-xl p-4 space-y-1"
              >
                <p className="text-lg font-extrabold text-amber-950">
                  {t.check.regStepTitle}
                </p>
                <p className="text-base text-slate-900">{t.check.regStepWhy}</p>
                <p className="text-sm text-slate-800">{t.check.regStepAsk}</p>
              </div>
            )}

          {/* 1. Main action in one large line */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-slate-600">
              <p className="font-semibold text-slate-700">
                {cp.districtLabel} {selectedDistrictName}
                {helperMode && farmerName.trim()
                  ? ` • ${farmerName.trim()}`
                  : ""}
              </p>
              {weatherInfo && (
                <p>
                  {weatherInfo.updatedAt
                    ? `${t.check.weatherLastUpdated} ${formatWeatherTimestamp(
                        weatherInfo.updatedAt
                      )} (${weatherInfo.source})`
                    : cp.weatherUnavailable}
                </p>
              )}
            </div>

            <div className={`rounded-2xl p-4 sm:p-5 ${actionDisplay.badgeClass} shadow-xs`}>
              <h2 className="font-extrabold text-xl sm:text-2xl tracking-wide">
                {t.check.actionTitles[result.action]}
              </h2>
            </div>

            <div className="space-y-2 bg-[#faf8f5] p-4 rounded-xl border border-slate-200">
              {(explainLines ?? result.reasonLines).map((line, index) => (
                <p key={index} className="text-base font-medium text-slate-900 leading-relaxed">
                  {line}
                </p>
              ))}
              {explainLoading && (
                <p className="text-sm text-slate-600">{cp.checkingWording}</p>
              )}
              {explainNote && !explainLoading && (
                <p className="text-sm text-slate-600">{explainNote}</p>
              )}
            </div>
          </div>

          {/* Registration warning when SELL_TO_TRADER wins */}
          {result.inputsUsed.pacsRegistered !== "yes" &&
            result.action === "SELL_TO_TRADER" && (
              <div className="bg-amber-50 border border-amber-300 rounded-xl p-4 space-y-1">
                <p className="text-base font-bold text-amber-950">
                  {t.check.regStepTitle}
                </p>
                <p className="text-sm text-slate-800">
                  {t.check.regStepWhy} {t.check.regStepAsk}
                </p>
              </div>
            )}

          {/* 2. Your next steps (max 4 numbered steps) */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-slate-900">
              {t.check.stepsHeading}
            </h3>
            <ol className="list-decimal pl-6 space-y-2 text-base text-slate-800">
              {result.steps.slice(0, 4).map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
          </div>

          {/* 3. Money gap card (only when verified MSP & trader price exist) */}
          {result.gapPerQuintal !== null && (
            <div className="border-t border-slate-200 pt-4 space-y-2">
              <h3 className="text-xl font-bold text-slate-900">
                {cp.priceComparisonHeading}
              </h3>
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
            </div>
          )}

          {/* 4. Questions to ask your PACS */}
          <div className="border-t border-slate-200 pt-4 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-xl font-bold text-slate-900">
                {t.check.questionsHeading}
              </h3>
              <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-bold uppercase bg-amber-100 text-amber-950 border border-amber-400">
                {t.check.unverifiedBadge}
              </span>
            </div>
            <p className="text-sm text-slate-600">{t.check.questionsNote}</p>
            <ul className="space-y-2">
              {result.questionsToAsk.map((q) => {
                const checked = Boolean(checkedQuestions[q.id]);
                return (
                  <li key={q.id}>
                    <label className="flex items-center gap-3 min-h-[48px] px-3 py-2 rounded-xl border border-slate-200 bg-[#faf8f5] cursor-pointer hover:bg-slate-100">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleQuestionItem(q.id)}
                        className="w-5 h-5 accent-[#14532d] shrink-0"
                      />
                      <span
                        className={`text-base ${
                          checked ? "line-through text-slate-500" : "text-slate-900"
                        }`}
                      >
                        {q.text}
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* 5. Document checklist */}
          <div className="border-t border-slate-200 pt-4 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-xl font-bold text-slate-900">
                {t.check.checklistHeading}
              </h3>
              {hasUnverifiedChecklist && (
                <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-bold uppercase bg-amber-100 text-amber-950 border border-amber-400">
                  {t.check.unverifiedBadge}
                </span>
              )}
            </div>
            <p className="text-sm text-slate-600">{cp.checklistConfirmNote}</p>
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

          {/* Share & Copy summary */}
          <div className="border-t border-slate-200 pt-4 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={handleCopySummary}
              className="min-h-[48px] px-4 py-2.5 rounded-xl border-2 border-[#14532d] bg-white text-[#14532d] font-bold text-base hover:bg-green-50 transition-colors cursor-pointer"
            >
              {copied ? t.check.copied : t.check.copySummary}
            </button>
            <button
              type="button"
              onClick={handleShareSummary}
              className="min-h-[48px] px-4 py-2.5 rounded-xl bg-[#14532d] text-white font-bold text-base hover:bg-green-800 transition-colors cursor-pointer"
            >
              {t.check.share}
            </button>
          </div>

          {/* 6. Show my numbers */}
          <details className="border border-slate-200 rounded-xl p-4 bg-slate-50">
            <summary className="min-h-[40px] flex items-center font-bold text-base text-slate-900 cursor-pointer">
              {t.check.showMyNumbers}
            </summary>
            <div className="mt-3 space-y-2 text-sm text-slate-800">
              <p>
                <strong>{cp.cropLabel}</strong> {result.inputsUsed.crop} |{" "}
                <strong>{cp.wetnessLabel}</strong> {result.inputsUsed.wetness} |{" "}
                <strong>{cp.registeredLabel}</strong> {result.inputsUsed.pacsRegistered}
              </p>
              <p>
                <strong>{cp.dryingDaysLabel}</strong> {result.dryingDaysUsed} |{" "}
                <strong>{cp.bufferDaysLabel}</strong> {result.buffer} |{" "}
                <strong>{cp.totalDaysLabel}</strong> {result.daysNeeded}
              </p>
              <p>
                <strong>{cp.firstGoodDayLabel}</strong>{" "}
                {result.firstGoodDayIndex !== null
                  ? `${cp.dayPrefix} ${result.firstGoodDayIndex}`
                  : cp.noneInForecast}
                {" | "}
                <strong>{cp.earliestFinishLabel}</strong>{" "}
                {result.earliestFinishDay !== null
                  ? `${cp.dayPrefix} ${result.earliestFinishDay}`
                  : cp.notEstimated}
              </p>
              <p>
                <strong>{cp.flagsLabel}</strong>{" "}
                {result.flags.length > 0 ? result.flags.join(", ") : cp.noneLabel}
              </p>
            </div>
          </details>

          {/* 7. Softer disclaimer on every result */}
          <p className="text-sm text-slate-700 bg-amber-50 border border-amber-300 rounded-xl p-4">
            {t.check.disclaimer}
          </p>
        </section>
      )}
    </div>
  );
}
