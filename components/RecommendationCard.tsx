"use client";

import type { RecommendationResult } from "@/lib/types";
import { ChevronDown, Lightbulb } from "lucide-react";
import { useState } from "react";

export function RecommendationCard({ result }: { result: RecommendationResult }) {
  const [open, setOpen] = useState(false);
  const { scenario, score, reasoning } = result;
  const fitPercent = Math.round(score * 100);

  return (
    <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:border-brand-200">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold text-slate-800">{scenario.title}</h3>
          <p className="mt-1 text-sm text-slate-600 line-clamp-2">{scenario.description}</p>
          <div className="mt-2 flex flex-wrap gap-1">
            {scenario.tags.slice(0, 3).map((t) => (
              <span
                key={t}
                className="rounded-full bg-brand-50 px-2 py-0.5 text-xs font-medium text-brand-700"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
        <div className="shrink-0 text-right">
          <span
            className={`inline-block rounded-full px-3 py-1 text-sm font-medium ${
              fitPercent >= 70 ? "bg-calm-100 text-calm-700" : fitPercent >= 50 ? "bg-amber-100 text-amber-800" : "bg-slate-100 text-slate-600"
            }`}
          >
            {fitPercent}% fit
          </span>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
      >
        <Lightbulb className="h-4 w-4" /> Why this fits you
        <ChevronDown className={`h-4 w-4 transition ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="mt-4 rounded-lg border border-brand-100 bg-brand-50/50 p-4">
          <h4 className="mb-2 text-sm font-semibold text-brand-800">Explainable AI</h4>
          <ul className="list-inside list-disc space-y-1 text-sm text-brand-800">
            {reasoning.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
