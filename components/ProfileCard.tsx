"use client";

import { useStore } from "@/lib/store";
import type { StudentProfile } from "@/lib/types";
import { getDimensionKeys } from "@/lib/ai/dimensions";

const DIMENSION_LABELS: Record<string, string> = {
  scientific: "Science",
  artistic: "Arts",
  social: "Social",
  enterprising: "Enterprising",
  conventional: "Conventional",
  realistic: "Realistic",
  analytical: "Analytical",
  creative: "Creative",
  practical: "Practical",
};

export function ProfileCard({ profile }: { profile: StudentProfile }) {
  const keys = getDimensionKeys();
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-xl font-semibold text-slate-800">Your AI profile</h2>
      <p className="mb-6 text-slate-600">
        Based on your diagnostics. Adjust priorities below to refine recommendations.
      </p>
      <div className="space-y-3">
        {keys.map((k) => (
          <div key={k}>
            <div className="mb-1 flex justify-between text-sm">
              <span className="text-slate-700">{DIMENSION_LABELS[k] ?? k}</span>
              <span className="text-slate-500">{Math.round((profile.dimensions[k] ?? 0) * 100)}%</span>
            </div>
            <div className="h-2 rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-brand-500 transition-all"
                style={{ width: `${(profile.dimensions[k] ?? 0) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 border-t border-slate-200 pt-6">
        <h3 className="mb-3 text-sm font-medium text-slate-700">Priorities</h3>
        <div className="space-y-3">
          <div>
            <label className="mb-1 block text-sm text-slate-600">Meaning vs. income</label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              defaultValue={profile.preferences.meaningVsIncome}
              className="w-full accent-brand-500"
            />
            <div className="mt-1 flex justify-between text-xs text-slate-500">
              <span>Income</span>
              <span>Meaning</span>
            </div>
          </div>
          <div>
            <label className="mb-1 block text-sm text-slate-600">Workload</label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              defaultValue={profile.preferences.workloadPreference}
              className="w-full accent-brand-500"
            />
            <div className="mt-1 flex justify-between text-xs text-slate-500">
              <span>Relaxed</span>
              <span>Intense</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
