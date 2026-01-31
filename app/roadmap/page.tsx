"use client";

import { useEffect, useState } from "react";
import { useStore } from "@/lib/store";
import Link from "next/link";
import { CheckCircle, Circle, Calendar } from "lucide-react";

export default function RoadmapPage() {
  const { profile, roadmap, setRoadmap, favorites, toggleRoadmapStep } = useStore();
  const [loading, setLoading] = useState(false);

  const generate = () => {
    if (!profile) return;
    setLoading(true);
    fetch("/api/roadmap", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ profile, targetProgramIds: favorites.length ? favorites : undefined }),
    })
      .then((r) => r.json())
      .then((data) => {
        setRoadmap(data);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (profile && !roadmap && favorites.length > 0) {
      generate();
    }
  }, []);

  if (!profile) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12 text-center">
        <p className="mb-4 text-slate-600">Build your profile and add favorite programs first.</p>
        <Link href="/career/profile" className="btn-primary mr-2">Go to profile</Link>
        <Link href="/universities" className="btn-secondary">Search universities</Link>
      </div>
    );
  }

  if (!roadmap) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12 text-center">
        <h1 className="mb-2 text-2xl font-bold text-slate-800">Admission roadmap</h1>
        <p className="mb-6 text-slate-600">
          Generate a personalized timeline of exams, deadlines, and steps.
        </p>
        <button
          type="button"
          onClick={generate}
          disabled={loading}
          className="btn-primary disabled:opacity-50"
        >
          {loading ? "Generating..." : "Generate my roadmap"}
        </button>
        <p className="mt-4 text-sm text-slate-500">
          Add <Link href="/universities" className="text-brand-600 hover:underline">favorite programs</Link> to tailor the plan.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="mb-2 text-2xl font-bold text-slate-800">Your roadmap</h1>
      <p className="mb-6 text-slate-600">
        Timeline and checklists. Update when goals change.
      </p>
      <div className="space-y-4">
        {roadmap.steps.map((step) => (
          <div
            key={step.id}
            className="card-soft flex items-center gap-4 p-4"
          >
            <button
              type="button"
              onClick={() => toggleRoadmapStep(step.id)}
              className="shrink-0 text-slate-400 hover:text-brand-500"
            >
              {step.completed ? <CheckCircle className="h-6 w-6 text-calm-500" /> : <Circle className="h-6 w-6" />}
            </button>
            <div className="min-w-0 flex-1">
              <p className={`font-medium ${step.completed ? "text-slate-500 line-through" : "text-slate-800"}`}>
                {step.title}
              </p>
              {step.dueDate && (
                <p className="flex items-center gap-1 text-sm text-slate-500">
                  <Calendar className="h-4 w-4" /> {step.dueDate}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-6 text-sm text-slate-500">
        What if you change your target? <Link href="/universities" className="text-brand-600 hover:underline">Update favorites</Link> and regenerate the roadmap.
      </p>
    </div>
  );
}
