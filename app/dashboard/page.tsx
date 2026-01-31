"use client";

import Link from "next/link";
import { useStore } from "@/lib/store";
import { Compass, Building2, Map, MessageCircle, ArrowRight, CheckCircle } from "lucide-react";

export default function DashboardPage() {
  const { profile, diagnosticsCompleted, roadmap, favorites, recommendations } = useStore();

  let nextStep = { href: "/career/diagnostics", label: "Complete diagnostics", desc: "Start with interests, abilities, and thinking style." };
  if (diagnosticsCompleted && !profile) {
    nextStep = { href: "/career/profile", label: "View your profile", desc: "See your AI profile and adjust priorities." };
  } else if (profile && recommendations.length === 0) {
    nextStep = { href: "/career/recommendations", label: "See recommendations", desc: "Get 5 to 10 career scenarios with explanations." };
  } else if (favorites.length === 0) {
    nextStep = { href: "/universities", label: "Search universities", desc: "Find programs and add favorites." };
  } else if (!roadmap) {
    nextStep = { href: "/roadmap", label: "Generate roadmap", desc: "Create your admission plan and checklists." };
  } else {
    nextStep = { href: "/roadmap", label: "Continue roadmap", desc: "Track progress and deadlines." };
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="mb-2 text-2xl font-bold text-slate-800">Dashboard</h1>
      <p className="mb-8 text-slate-600">Your progress and next steps.</p>

      <div className="mb-8 rounded-2xl border border-brand-200 bg-brand-50/50 p-6">
        <h2 className="mb-2 font-semibold text-brand-800">Next step</h2>
        <p className="mb-4 text-sm text-brand-700">{nextStep.desc}</p>
        <Link href={nextStep.href} className="btn-primary inline-flex items-center gap-2">
          {nextStep.label} <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="card-soft flex items-center gap-4 p-4">
          <div className={diagnosticsCompleted ? "rounded-full bg-calm-100 p-2" : "rounded-full bg-slate-100 p-2"}>
            {diagnosticsCompleted ? <CheckCircle className="h-6 w-6 text-calm-600" /> : <Compass className="h-6 w-6 text-slate-500" />}
          </div>
          <div>
            <p className="font-medium text-slate-800">Diagnostics</p>
            <p className="text-sm text-slate-500">{diagnosticsCompleted ? "Done" : "Not started"}</p>
          </div>
          <Link href="/career" className="ml-auto text-sm font-medium text-brand-600 hover:underline">Career</Link>
        </div>
        <div className="card-soft flex items-center gap-4 p-4">
          <div className="rounded-full bg-slate-100 p-2">
            <Building2 className="h-6 w-6 text-slate-500" />
          </div>
          <div>
            <p className="font-medium text-slate-800">Favorites</p>
            <p className="text-sm text-slate-500">{favorites.length} programs</p>
          </div>
          <Link href="/universities" className="ml-auto text-sm font-medium text-brand-600 hover:underline">Universities</Link>
        </div>
        <div className="card-soft flex items-center gap-4 p-4">
          <div className={roadmap ? "rounded-full bg-calm-100 p-2" : "rounded-full bg-slate-100 p-2"}>
            {roadmap ? <CheckCircle className="h-6 w-6 text-calm-600" /> : <Map className="h-6 w-6 text-slate-500" />}
          </div>
          <div>
            <p className="font-medium text-slate-800">Roadmap</p>
            <p className="text-sm text-slate-500">{roadmap ? "Active" : "Not generated"}</p>
          </div>
          <Link href="/roadmap" className="ml-auto text-sm font-medium text-brand-600 hover:underline">Roadmap</Link>
        </div>
        <Link href="/mentor" className="card-soft flex items-center gap-4 p-4 transition hover:border-brand-300">
          <div className="rounded-full bg-brand-100 p-2">
            <MessageCircle className="h-6 w-6 text-brand-600" />
          </div>
          <div>
            <p className="font-medium text-slate-800">AI Mentor</p>
            <p className="text-sm text-slate-500">Talk about doubts or next steps</p>
          </div>
          <span className="ml-auto text-sm font-medium text-brand-600">Mentor</span>
        </Link>
      </div>
    </div>
  );
}
