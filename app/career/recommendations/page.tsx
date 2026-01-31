"use client";

import { useEffect, useState } from "react";
import { useStore } from "@/lib/store";
import { RecommendationCard } from "@/components/RecommendationCard";
import Link from "next/link";
import { MessageCircle } from "lucide-react";

export default function RecommendationsPage() {
  const { profile, recommendations, setRecommendations, loadDemo } = useStore();
  const [loading, setLoading] = useState(false);
  const [usedDemo, setUsedDemo] = useState(false);

  useEffect(() => {
    if (profile && recommendations.length === 0) {
      setLoading(true);
      fetch("/api/recommendations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profile),
      })
        .then((r) => r.json())
        .then((data) => {
          if (data.recommendations) setRecommendations(data.recommendations);
        })
        .finally(() => setLoading(false));
    }
  }, [profile, setRecommendations]);

  const handleLoadDemo = () => {
    loadDemo();
    setUsedDemo(true);
  };

  if (!profile && !usedDemo) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12 text-center">
        <p className="mb-4 text-slate-600">Build your profile first to get recommendations.</p>
        <Link href="/career/profile" className="btn-primary mr-2">
          Go to profile
        </Link>
        <button type="button" onClick={handleLoadDemo} className="btn-secondary">
          Load demo profile
        </button>
      </div>
    );
  }

  const list = profile ? recommendations : [];
  const stillLoading = profile && list.length === 0 && loading;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="mb-2 text-2xl font-bold text-slate-800">Career recommendations</h1>
      <p className="mb-6 text-slate-600">
        5–10 scenarios with explainable fit. Click &quot;Why this fits you&quot; on each card.
      </p>
      <div className="mb-6 flex items-center gap-4">
        <Link
          href="/mentor"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          <MessageCircle className="h-4 w-4" /> Not sure? Talk to mentor
        </Link>
      </div>
      {stillLoading && (
        <p className="py-8 text-center text-slate-500">Loading recommendations...</p>
      )}
      {!stillLoading && list.length === 0 && profile && (
        <p className="py-8 text-center text-slate-500">No recommendations yet. Try adjusting your profile.</p>
      )}
      <div className="space-y-4">
        {list.map((r) => (
          <RecommendationCard key={r.scenario.id} result={r} />
        ))}
      </div>
    </div>
  );
}
