"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useStore } from "@/lib/store";
import { PROGRAMS, UNIVERSITIES } from "@/lib/data/universities";
import Link from "next/link";
import { Star, ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";

type MatchResult = { score: number; level: string; reasons: string[] };

function ProgramDetailContent() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id") ?? "";
  const { profile, favorites, addFavorite, removeFavorite } = useStore();
  const [match, setMatch] = useState<MatchResult | null>(null);

  const program = PROGRAMS.find((p) => p.id === id);
  const university = program ? UNIVERSITIES.find((u) => u.id === program.universityId) : null;

  useEffect(() => {
    if (!program || !profile?.dimensions) return;
    fetch("/api/match", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ profile, programId: program.id }),
    })
      .then((r) => r.json())
      .then(setMatch);
  }, [program?.id, profile]);

  if (!program || !university) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12 text-center">
        <p className="mb-4 text-slate-600">Program not found.</p>
        <Link href="/universities" className="btn-primary">Back to catalog</Link>
      </div>
    );
  }

  const isFav = favorites.includes(program.id);
  const matchLevel = match?.level ?? "";
  const matchClass = matchLevel === "high" ? "border-calm-200 bg-calm-50" : matchLevel === "medium" ? "border-amber-200 bg-amber-50" : "border-slate-200 bg-slate-50";

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <Link href="/universities" className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-800">
        <ArrowLeft className="h-4 w-4" /> Back to catalog
      </Link>
      <div className="card-soft p-6">
        <div className="mb-4 flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">{program.name}</h1>
            <p className="text-slate-600">{university.name} · {university.city}</p>
          </div>
          <button
            type="button"
            onClick={() => isFav ? removeFavorite(program.id) : addFavorite(program.id)}
            className="rounded-lg border border-slate-300 bg-white p-2 text-slate-600 hover:bg-slate-50"
          >
            <Star className={isFav ? "h-5 w-5 fill-amber-400 text-amber-500" : "h-5 w-5"} />
          </button>
        </div>

        {match && (
          <div className={"mb-6 rounded-lg border p-4 " + matchClass}>
            <h3 className="mb-2 font-semibold text-slate-800">Admission chance</h3>
            <p className="text-2xl font-bold text-slate-800">{match.score}%</p>
            <ul className="mt-2 list-inside list-disc text-sm text-slate-600">
              {match.reasons.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="space-y-4">
          <div>
            <h3 className="font-semibold text-slate-800">Field and degree</h3>
            <p className="text-slate-600">{program.field} · {program.degree}</p>
          </div>
          <div>
            <h3 className="font-semibold text-slate-800">Requirements</h3>
            <p className="text-slate-600">{program.requirements.description}</p>
            <p className="mt-1 text-sm text-slate-500">Exams: {program.requirements.examSubjects.join(", ")}</p>
          </div>
          <div>
            <h3 className="font-semibold text-slate-800">Duration</h3>
            <p className="text-slate-600">{program.duration}</p>
          </div>
        </div>
      </div>
      <div className="mt-6 flex gap-4">
        <Link href="/roadmap" className="btn-primary">Add to roadmap</Link>
        <Link href="/universities" className="btn-secondary">Back to catalog</Link>
      </div>
    </div>
  );
}

export default function ProgramDetailPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-2xl px-4 py-12 text-center text-slate-500">Loading...</div>}>
      <ProgramDetailContent />
    </Suspense>
  );
}
