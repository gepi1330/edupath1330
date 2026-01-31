"use client";

import { useEffect, useState } from "react";
import { useStore } from "@/lib/store";
import Link from "next/link";
import { UNIVERSITIES, PROGRAMS } from "@/lib/data/universities";
import { Search, Star, Building2 } from "lucide-react";

export default function UniversitiesPage() {
  const { profile, favorites, addFavorite, removeFavorite } = useStore();
  const [search, setSearch] = useState("");
  const [universityFilter, setUniversityFilter] = useState("");
  const [matches, setMatches] = useState<Record<string, { score: number; level: string }>>({});

  useEffect(() => {
    if (!profile?.dimensions) return;
    fetch("/api/match", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ profile }),
    })
      .then((r) => r.json())
      .then((data) => {
        if (data.matches) {
          const map: Record<string, { score: number; level: string }> = {};
          data.matches.forEach((m: { programId: string; score: number; level: string }) => {
            map[m.programId] = { score: m.score, level: m.level };
          });
          setMatches(map);
        }
      });
  }, [profile]);

  const filtered = PROGRAMS.filter((p) => {
    const u = UNIVERSITIES.find((u) => u.id === p.universityId);
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || (u?.name.toLowerCase().includes(search.toLowerCase()));
    const matchUni = !universityFilter || p.universityId === universityFilter;
    return matchSearch && matchUni;
  });

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="mb-2 text-2xl font-bold text-slate-800">Universities and programs</h1>
      <p className="mb-6 text-slate-600">
        Search, compare, and see admission chance. Add favorites.
      </p>

      <div className="mb-6 flex flex-wrap gap-4">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search programs or universities..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-soft pl-10"
          />
        </div>
        <select
          value={universityFilter}
          onChange={(e) => setUniversityFilter(e.target.value)}
          className="input-soft w-auto"
        >
          <option value="">All universities</option>
          {UNIVERSITIES.map((u) => (
            <option key={u.id} value={u.id}>{u.name}</option>
          ))}
        </select>
      </div>

      <div className="space-y-4">
        {filtered.map((p) => {
          const u = UNIVERSITIES.find((u) => u.id === p.universityId);
          const match = matches[p.id];
          const isFav = favorites.includes(p.id);
          return (
            <div key={p.id} className="card-soft flex flex-wrap items-center gap-4 p-5">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h2 className="font-semibold text-slate-800">{p.name}</h2>
                  {match && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                        match.level === "high" ? "bg-calm-100 text-calm-700" :
                        match.level === "medium" ? "bg-amber-100 text-amber-800" : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {match.score}% match
                    </span>
                  )}
                </div>
                <p className="text-sm text-slate-500">{u?.name} · {p.field}</p>
                <p className="mt-1 text-sm text-slate-600">{p.requirements.description}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => isFav ? removeFavorite(p.id) : addFavorite(p.id)}
                  className="rounded-lg border border-slate-300 bg-white p-2 text-slate-600 hover:bg-slate-50"
                  title={isFav ? "Remove from favorites" : "Add to favorites"}
                >
                  <Star className={isFav ? "h-5 w-5 fill-amber-400 text-amber-500" : "h-5 w-5"} />
                </button>
                <Link href={`/universities/program?id=${p.id}`} className="btn-primary text-sm">View</Link>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <p className="py-12 text-center text-slate-500">No programs match your filters.</p>
      )}
    </div>
  );
}
