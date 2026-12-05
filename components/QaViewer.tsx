"use client";

import { useState } from "react";
import { MISMATCH_NOTES, QA_SECTIONS } from "@/lib/qa-data";

export default function QaViewer() {
  const [query, setQuery] = useState("");
  const [expandAll, setExpandAll] = useState(false);

  const normalized = query.trim().toLowerCase();

  const filteredSections = QA_SECTIONS.map((section) => {
    if (!normalized) return section;
    const items = section.items.filter(
      (item) =>
        item.question.toLowerCase().includes(normalized) ||
        item.shortAnswer.toLowerCase().includes(normalized) ||
        item.deeperAnswer.toLowerCase().includes(normalized) ||
        item.ifPushedQ.toLowerCase().includes(normalized) ||
        item.ifPushedA.toLowerCase().includes(normalized) ||
        item.whereInRepo.some((p) => p.toLowerCase().includes(normalized))
    );
    return { ...section, items };
  }).filter((section) => section.items.length > 0);

  return (
    <div className="space-y-6">
      <div className="bg-white border-2 border-slate-200 rounded-xl p-4 space-y-3">
        <label
          htmlFor="qa-search"
          className="block text-base font-bold text-slate-900"
        >
          Search jury Q&amp;A
        </label>
        <div className="flex flex-wrap gap-3">
          <input
            id="qa-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by keyword (e.g. MSP, Gemini, offline, Lighthouse)..."
            className="flex-1 min-w-[220px] min-h-[48px] px-4 py-2 rounded-xl border-2 border-slate-300 bg-white text-slate-900 text-base"
          />
          <button
            type="button"
            onClick={() => setExpandAll((prev) => !prev)}
            className="min-h-[48px] px-4 py-2 rounded-xl border-2 border-[#2E7D32] bg-white text-[#1B4332] font-bold text-base hover:bg-[#E8F5E9] cursor-pointer"
          >
            {expandAll ? "Collapse sections" : "Expand all sections"}
          </button>
        </div>
      </div>

      {filteredSections.length === 0 ? (
        <p className="text-base text-slate-700 bg-white border border-slate-200 rounded-xl p-5">
          No matching questions found for &ldquo;{query}&rdquo;.
        </p>
      ) : (
        <div className="space-y-4">
          {filteredSections.map((section) => (
            <details
              key={`${section.id}-${expandAll ? "open" : "closed"}-${normalized ? "search" : "idle"}`}
              open={expandAll || normalized.length > 0 || section.id === "A"}
              className="bg-white border-2 border-slate-200 rounded-xl p-4 sm:p-5"
            >
              <summary className="min-h-[48px] flex items-center text-xl font-bold text-[#1B4332] cursor-pointer">
                {section.title} ({section.items.length})
              </summary>

              <div className="mt-4 space-y-5">
                {section.items.map((item) => (
                  <article
                    key={item.id}
                    className="border-t border-slate-200 pt-4 space-y-2.5"
                  >
                    <h2 className="text-lg font-extrabold text-slate-900">
                      Q ({item.id}): {item.question}
                    </h2>

                    <div className="bg-[#E8F5E9] border border-[#2E7D32]/25 rounded-lg p-3 space-y-1">
                      <p className="text-sm font-bold uppercase tracking-wide text-[#1B4332]">
                        30-second answer
                      </p>
                      <p className="text-base text-slate-900 leading-relaxed">
                        {item.shortAnswer}
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p className="text-sm font-bold uppercase tracking-wide text-slate-600">
                        Deeper answer
                      </p>
                      <p className="text-base text-slate-800 whitespace-pre-line leading-relaxed">
                        {item.deeperAnswer}
                      </p>
                    </div>

                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 space-y-1">
                      <p className="text-sm font-bold text-amber-950">
                        If pushed: {item.ifPushedQ}
                      </p>
                      <p className="text-base text-slate-800">
                        {item.ifPushedA}
                      </p>
                    </div>

                    <p className="text-sm text-slate-600">
                      <strong>Where in the repo:</strong>{" "}
                      <code>{item.whereInRepo.join(", ")}</code>
                    </p>
                  </article>
                ))}
              </div>
            </details>
          ))}
        </div>
      )}

      <details
        open
        className="bg-amber-50 border-2 border-amber-300 rounded-xl p-4 sm:p-5"
      >
        <summary className="min-h-[48px] flex items-center text-xl font-bold text-amber-950 cursor-pointer">
          Mismatch Notes (Code vs Prompt Assumptions)
        </summary>
        <ul className="mt-3 list-disc pl-6 space-y-2 text-base text-slate-900">
          {MISMATCH_NOTES.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </details>
    </div>
  );
}
