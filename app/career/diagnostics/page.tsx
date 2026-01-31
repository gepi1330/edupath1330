"use client";

import { useStore } from "@/lib/store";
import { DiagnosticsWizard } from "@/components/DiagnosticsWizard";
import Link from "next/link";

export default function DiagnosticsPage() {
  const { diagnosticsCompleted } = useStore();

  if (diagnosticsCompleted) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12 text-center">
        <p className="mb-4 text-slate-600">You have already completed diagnostics.</p>
        <Link href="/career/profile" className="btn-primary">View my profile</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="mb-2 text-2xl font-bold text-slate-800">Diagnostics</h1>
      <p className="mb-8 text-slate-600">
        Step 1 of 3: Interests, abilities, and thinking style. Your answers build your AI profile.
      </p>
      <DiagnosticsWizard />
    </div>
  );
}
