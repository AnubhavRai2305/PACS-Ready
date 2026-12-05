import type {
  DailyForecast,
  District,
  RulesConfig,
  WeatherSummary,
} from "./types";

const WEATHER_CACHE_PREFIX = "pacs_ready_weather_v1_";
const DEFAULT_FETCH_TIMEOUT_MS = 5000;

interface CachedWeatherPayload {
  days: DailyForecast[];
  updatedAt: string;
}

function getStorage(): Storage | null {
  try {
    if (
      typeof globalThis !== "undefined" &&
      "localStorage" in globalThis &&
      globalThis.localStorage != null
    ) {
      return globalThis.localStorage;
    }
  } catch {
    return null;
  }
  return null;
}

/**
 * Returns the 0-based index of the first forecast day suitable for drying grain,
 * or null if no day meets the rain probability and rain volume limits.
 */
export function findFirstGoodDryingDay(
  days: DailyForecast[],
  maxRainProb: number,
  maxRainMm: number
): number | null {
  for (let i = 0; i < days.length; i += 1) {
    const day = days[i];
    if (day.rainProbabilityPercent <= maxRainProb && day.rainMm <= maxRainMm) {
      return i;
    }
  }
  return null;
}

/**
 * Reads cached weather for a district from localStorage, if available and valid.
 */
export function getCachedWeather(
  districtId: string,
  rules: RulesConfig
): WeatherSummary | null {
  const storage = getStorage();
  if (!storage) {
    return null;
  }

  try {
    const raw = storage.getItem(`${WEATHER_CACHE_PREFIX}${districtId}`);
    if (!raw) {
      return null;
    }
    const parsed = JSON.parse(raw) as Partial<CachedWeatherPayload>;
    if (!Array.isArray(parsed.days) || typeof parsed.updatedAt !== "string") {
      return null;
    }

    const days = parsed.days.filter(
      (item): item is DailyForecast =>
        typeof item === "object" &&
        item !== null &&
        typeof item.date === "string" &&
        typeof item.rainProbabilityPercent === "number" &&
        Number.isFinite(item.rainProbabilityPercent) &&
        typeof item.rainMm === "number" &&
        Number.isFinite(item.rainMm)
    );

    if (days.length === 0) {
      return null;
    }

    const { maxRainProbabilityPercent, maxRainMm } =
      rules.assumptions.goodDryingDay;

    return {
      days,
      firstGoodDayIndex: findFirstGoodDryingDay(
        days,
        maxRainProbabilityPercent,
        maxRainMm
      ),
      source: "cached",
      updatedAt: parsed.updatedAt,
      note: "Using saved weather forecast.",
    };
  } catch {
    return null;
  }
}

function saveCachedWeather(
  districtId: string,
  days: DailyForecast[],
  updatedAt: string
): void {
  const storage = getStorage();
  if (!storage) {
    return;
  }
  try {
    const payload: CachedWeatherPayload = { days, updatedAt };
    storage.setItem(
      `${WEATHER_CACHE_PREFIX}${districtId}`,
      JSON.stringify(payload)
    );
  } catch {
    // Ignore storage quota or private mode errors.
  }
}

interface OpenMeteoResponse {
  daily?: {
    time?: unknown;
    precipitation_probability_max?: unknown;
    precipitation_sum?: unknown;
  };
}

function parseOpenMeteoDays(data: OpenMeteoResponse): DailyForecast[] | null {
  const daily = data.daily;
  if (!daily) {
    return null;
  }
  const times = daily.time;
  const probs = daily.precipitation_probability_max;
  const sums = daily.precipitation_sum;

  if (!Array.isArray(times) || !Array.isArray(probs) || !Array.isArray(sums)) {
    return null;
  }

  const length = Math.min(times.length, probs.length, sums.length);
  if (length === 0) {
    return null;
  }

  const days: DailyForecast[] = [];
  for (let i = 0; i < length; i += 1) {
    const date = times[i];
    const prob = probs[i];
    const mm = sums[i];
    if (
      typeof date !== "string" ||
      typeof prob !== "number" ||
      !Number.isFinite(prob) ||
      typeof mm !== "number" ||
      !Number.isFinite(mm)
    ) {
      return null;
    }
    days.push({
      date,
      rainProbabilityPercent: prob,
      rainMm: mm,
    });
  }

  return days;
}

/**
 * Fetches 7-day forecast for a district from Open-Meteo, caches it on success,
 * and falls back to cached or unavailable summary on failure.
 */
export async function fetchDistrictWeather(
  district: District,
  rules: RulesConfig
): Promise<WeatherSummary> {
  const url =
    `https://api.open-meteo.com/v1/forecast` +
    `?latitude=${encodeURIComponent(district.lat)}` +
    `&longitude=${encodeURIComponent(district.lng)}` +
    `&daily=precipitation_probability_max,precipitation_sum` +
    `&forecast_days=7&timezone=Asia%2FKolkata`;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), DEFAULT_FETCH_TIMEOUT_MS);

  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) {
      throw new Error(`Weather API returned status ${response.status}`);
    }

    const json = (await response.json()) as OpenMeteoResponse;
    const days = parseOpenMeteoDays(json);
    if (!days) {
      throw new Error("Invalid weather payload");
    }

    const updatedAt = new Date().toISOString();
    saveCachedWeather(district.id, days, updatedAt);

    const { maxRainProbabilityPercent, maxRainMm } =
      rules.assumptions.goodDryingDay;

    return {
      days,
      firstGoodDayIndex: findFirstGoodDryingDay(
        days,
        maxRainProbabilityPercent,
        maxRainMm
      ),
      source: "live",
      updatedAt,
    };
  } catch {
    const cached = getCachedWeather(district.id, rules);
    if (cached) {
      return cached;
    }

    return {
      days: [],
      firstGoodDayIndex: null,
      source: "unavailable",
      updatedAt: null,
      note: "Weather forecast is unavailable. Using default drying estimate.",
    };
  } finally {
    clearTimeout(timeoutId);
  }
}
