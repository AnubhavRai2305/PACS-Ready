import { NextResponse } from "next/server";
import {
  EXPLAIN_SYSTEM_PROMPT,
  checkRateLimit,
  parseExplainLines,
  validateExplainRequest,
} from "@/lib/explain";
import { getLanguageInstructionName } from "@/lib/i18n";
import type { ExplainResponse } from "@/lib/types";

export async function POST(request: Request) {
  const rawText = await request.text().catch(() => null);
  if (rawText === null || new TextEncoder().encode(rawText).length > 8192) {
    return NextResponse.json(
      { error: "Request payload is missing or exceeds maximum size." },
      { status: 400 }
    );
  }

  let rawBody: unknown = null;
  try {
    rawBody = JSON.parse(rawText);
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const validation = validateExplainRequest(rawBody);

  if (!validation.ok) {
    return NextResponse.json({ error: validation.error }, { status: 400 });
  }

  const { decision, districtName, language = "en" } = validation.data;

  const forwardedFor = request.headers.get("x-forwarded-for");
  const clientIp =
    forwardedFor?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip")?.trim() ||
    "anonymous";

  if (!checkRateLimit(clientIp)) {
    const fallback: ExplainResponse = {
      lines: decision.reasonLines,
      source: "fallback",
      note: "Too many requests right now. Showing rule-based summary.",
    };
    return NextResponse.json(fallback, { status: 429 });
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  const model = process.env.GEMINI_MODEL?.trim();

  if (!apiKey || !model) {
    const fallback: ExplainResponse = {
      lines: decision.reasonLines,
      source: "fallback",
      note: "AI explanation is not configured. Showing rule-based summary.",
    };
    return NextResponse.json(fallback);
  }

  try {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      model
    )}:generateContent?key=${encodeURIComponent(apiKey)}`;

    const promptPayload = {
      districtName,
      action: decision.action,
      reasonLines: decision.reasonLines,
      steps: decision.steps,
      daysNeeded: decision.daysNeeded,
      dryingDaysUsed: decision.dryingDaysUsed,
      buffer: decision.buffer,
      firstGoodDayIndex: decision.firstGoodDayIndex,
      earliestFinishDay: decision.earliestFinishDay,
      gapPerQuintal: decision.gapPerQuintal,
      totalGap: decision.totalGap,
      flags: decision.flags,
      inputsUsed: decision.inputsUsed,
    };

    const geminiRes = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: EXPLAIN_SYSTEM_PROMPT }],
        },
        contents: [
          {
            role: "user",
            parts: [
              {
                text: `Rewrite this decision into 3 short lines in ${getLanguageInstructionName(
                  language
                )} without inventing any new numbers or facts:\n${JSON.stringify(
                  promptPayload
                )}`,
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.2,
          maxOutputTokens: 220,
        },
      }),
      signal: AbortSignal.timeout(8000),
    });

    if (!geminiRes.ok) {
      const fallback: ExplainResponse = {
        lines: decision.reasonLines,
        source: "fallback",
        note: "AI explanation unavailable right now. Showing rule-based summary.",
      };
      return NextResponse.json(fallback);
    }

    const geminiJson = (await geminiRes.json()) as {
      candidates?: Array<{
        content?: {
          parts?: Array<{ text?: string }>;
        };
      }>;
    };

    const rawText =
      geminiJson?.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
    const parsedLines = parseExplainLines(rawText);

    if (!parsedLines) {
      const fallback: ExplainResponse = {
        lines: decision.reasonLines,
        source: "fallback",
        note: "Could not format AI summary. Showing rule-based summary.",
      };
      return NextResponse.json(fallback);
    }

    const success: ExplainResponse = {
      lines: parsedLines,
      source: "ai",
    };
    return NextResponse.json(success);
  } catch {
    const fallback: ExplainResponse = {
      lines: decision.reasonLines,
      source: "fallback",
      note: "AI explanation timed out or failed. Showing rule-based summary.",
    };
    return NextResponse.json(fallback);
  }
}
