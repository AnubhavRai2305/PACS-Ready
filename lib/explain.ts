import type { ActionType, DecisionResult, ExplainRequest } from "./types";
import { isValidLanguageCode } from "./i18n";

export const EXPLAIN_SYSTEM_PROMPT =
  "Explain this decision in 3 short lines for a farmer with basic reading skills. Do not change the action, add numbers, or give advice beyond the data provided.";

const VALID_ACTIONS: readonly ActionType[] = [
  "DRY_THEN_PACS",
  "GO_TO_PACS_NOW",
  "SELL_TO_TRADER",
];

const rateLimitStore = new Map<string, number[]>();

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isStringArray(value: unknown): value is string[] {
  return (
    Array.isArray(value) && value.every((item) => typeof item === "string")
  );
}

/**
 * Validates an incoming explain API request and enforces a maximum payload size.
 */
export function validateExplainRequest(
  raw: unknown,
  maxBytes = 8192
): { ok: true; data: ExplainRequest } | { ok: false; error: string } {
  if (!isPlainObject(raw)) {
    return { ok: false, error: "Request body must be an object." };
  }

  let byteLength = 0;
  try {
    const serialized = JSON.stringify(raw);
    byteLength = new TextEncoder().encode(serialized).length;
  } catch {
    return { ok: false, error: "Request body could not be serialized." };
  }

  if (byteLength > maxBytes) {
    return { ok: false, error: "Request payload exceeds maximum size." };
  }

  if (
    typeof raw.districtName !== "string" ||
    raw.districtName.trim().length === 0
  ) {
    return { ok: false, error: "districtName must be a non-empty string." };
  }

  const decision = raw.decision;
  if (!isPlainObject(decision)) {
    return { ok: false, error: "decision must be an object." };
  }

  if (
    typeof decision.action !== "string" ||
    !VALID_ACTIONS.includes(decision.action as ActionType)
  ) {
    return { ok: false, error: "decision.action is invalid." };
  }

  if (!isStringArray(decision.reasonLines) || decision.reasonLines.length !== 3) {
    return {
      ok: false,
      error: "decision.reasonLines must be an array of 3 strings.",
    };
  }

  if (!isStringArray(decision.steps)) {
    return { ok: false, error: "decision.steps must be an array of strings." };
  }

  if (
    typeof decision.daysNeeded !== "number" ||
    !Number.isFinite(decision.daysNeeded) ||
    typeof decision.buffer !== "number" ||
    !Number.isFinite(decision.buffer) ||
    typeof decision.dryingDaysUsed !== "number" ||
    !Number.isFinite(decision.dryingDaysUsed)
  ) {
    return {
      ok: false,
      error: "decision timing fields must be valid numbers.",
    };
  }

  if (!Array.isArray(decision.checklist) || !Array.isArray(decision.flags)) {
    return {
      ok: false,
      error: "decision.checklist and decision.flags must be arrays.",
    };
  }

  if (!isPlainObject(decision.inputsUsed)) {
    return { ok: false, error: "decision.inputsUsed must be an object." };
  }

  const language = isValidLanguageCode(raw.language) ? raw.language : "en";

  return {
    ok: true,
    data: {
      districtName: raw.districtName.trim(),
      decision: decision as unknown as DecisionResult,
      language,
    },
  };
}

/**
 * Simple in-memory sliding-window rate limiter.
 * Returns true if the request is allowed, or false if the limit is exceeded.
 */
export function checkRateLimit(
  clientKey: string,
  limit = 15,
  windowMs = 60_000
): boolean {
  const key = clientKey.trim() || "anonymous";
  const now = Date.now();
  const windowStart = now - windowMs;

  if (rateLimitStore.size > 500) {
    for (const [entryKey, timestamps] of rateLimitStore.entries()) {
      const active = timestamps.filter((ts) => ts > windowStart);
      if (active.length === 0) {
        rateLimitStore.delete(entryKey);
      } else {
        rateLimitStore.set(entryKey, active);
      }
    }
  }

  const existing = rateLimitStore.get(key) ?? [];
  const recent = existing.filter((timestamp) => timestamp > windowStart);

  if (recent.length >= limit) {
    rateLimitStore.set(key, recent);
    return false;
  }

  recent.push(now);
  rateLimitStore.set(key, recent);
  return true;
}

/**
 * Parses model output text into exactly 3 non-empty lines, or returns null.
 */
export function parseExplainLines(
  text: string
): [string, string, string] | null {
  if (typeof text !== "string") {
    return null;
  }

  const lines = text
    .split(/\r?\n/)
    .map((line) => line.trim().replace(/^(?:\d+[.)]\s*|[-*•]\s*)/, "").trim())
    .filter((line) => line.length > 0);

  if (lines.length < 3) {
    return null;
  }

  return [lines[0], lines[1], lines[2]];
}
