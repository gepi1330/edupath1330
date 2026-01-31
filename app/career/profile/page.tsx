"use client";

import { useEffect, useState } from "react";
import { useStore } from "@/lib/store";
import { ProfileCard } from "@/components/ProfileCard";
import Link from "next/link";

export default function ProfilePage() {
  const { profile, diagnosticsCompleted, loadDemo } = useStore();
  const [showDemo, setShowDemo] = useState(false);

  useEffect(() => {
    if (!profile && !diagnosticsCompleted && showDemo) {
      loadDemo();
    }
  }, [profile, diagnosticsCompleted, showDemo, loadDemo]);

  if (!profile && !diagnosticsCompleted) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12 text-center">
        <p className="mb-4 text-slate-600">Complete diagnostics first to see your profile.</p>
        <Link href="/career/diagnostics" className="btn-primary mr-2">
          Go to diagnostics
        </Link>
        <button type="button" onClick={() => setShowDemo(true)} className="btn-secondary">
          Load demo profile
        </button>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12 text-center">
        <p className="text-slate-600">Loading...</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="mb-2 text-2xl font-bold text-slate-800">Your profile</h1>
      <p className="mb-8 text-slate-600">
        Adjust priorities to refine your recommendations. Then see career scenarios.
      </p>
      <ProfileCard profile={profile} />
      <div className="mt-8 flex justify-end">
        <Link href="/career/recommendations" className="btn-primary">
          See my recommendations
        </Link>
      </div>
    </div>
  );
}
