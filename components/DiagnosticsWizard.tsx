"use client";

import { useState } from "react";
import { DIAGNOSTIC_BLOCKS, DIAGNOSTIC_QUESTIONS } from "@/lib/data/diagnostics";
import { useStore } from "@/lib/store";
import { ChevronRight, ChevronLeft } from "lucide-react";

const SCALE_LABELS = ["Not at all", "A little", "Somewhat", "Quite a bit", "Very much"];

export function DiagnosticsWizard() {
  const [blockIndex, setBlockIndex] = useState(0);
  const { diagnosticAnswers, addDiagnosticAnswer, submitDiagnostics } = useStore();
  const block = DIAGNOSTIC_BLOCKS[blockIndex];
  const questions = DIAGNOSTIC_QUESTIONS.filter((q) => q.block === block.id);

  const getValue = (qId: string) => {
    const a = diagnosticAnswers.find((x) => x.questionId === qId);
    if (!a) return undefined;
    return Array.isArray(a.value) ? a.value[0] : a.value;
  };

  const setValue = (qId: string, v: number) => {
    addDiagnosticAnswer(qId, v);
  };

  const allAnswered = questions.every((q) => getValue(q.id) !== undefined);
  const isLast = blockIndex === DIAGNOSTIC_BLOCKS.length - 1;

  const handleNext = () => {
    if (isLast && allAnswered) {
      submitDiagnostics();
      return;
    }
    if (allAnswered && blockIndex < DIAGNOSTIC_BLOCKS.length - 1) {
      setBlockIndex((i) => i + 1);
    }
  };

  const handleBack = () => {
    if (blockIndex > 0) setBlockIndex((i) => i - 1);
  };

  return (
    <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-center gap-2 text-sm text-slate-500">
        <span>Step {blockIndex + 1} of {DIAGNOSTIC_BLOCKS.length}</span>
        <div className="flex-1 h-1.5 rounded-full bg-slate-200">
          <div
            className="h-full rounded-full bg-brand-500 transition-all"
            style={{ width: `${((blockIndex + 1) / DIAGNOSTIC_BLOCKS.length) * 100}%` }}
          />
        </div>
      </div>
      <h2 className="mb-1 text-xl font-semibold text-slate-800">{block.title}</h2>
      <p className="mb-6 text-slate-600">{block.description}</p>

      <ul className="space-y-6">
        {questions.map((q) => (
          <li key={q.id}>
            <p className="mb-2 text-slate-700">{q.text}</p>
            <div className="flex flex-wrap gap-2">
              {[0, 0.25, 0.5, 0.75, 1].map((val, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setValue(q.id, val)}
                  className={`rounded-lg border px-3 py-2 text-sm font-medium transition ${
                    getValue(q.id) === val
                      ? "border-brand-500 bg-brand-50 text-brand-700"
                      : "border-slate-300 bg-white text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {SCALE_LABELS[i]}
                </button>
              ))}
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-8 flex justify-between">
        <button
          type="button"
          onClick={handleBack}
          disabled={blockIndex === 0}
          className="btn-secondary flex items-center gap-1 disabled:opacity-50"
        >
          <ChevronLeft className="h-4 w-4" /> Back
        </button>
        <button
          type="button"
          onClick={handleNext}
          disabled={!allAnswered}
          className="btn-primary flex items-center gap-1 disabled:opacity-50"
        >
          {isLast ? "Save and see my profile" : "Next"} <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
