"use client";

import Link from "next/link";
import { useStore } from "@/lib/store";
import { Compass, User, Lightbulb, ChevronRight } from "lucide-react";

const links = [
  { href: "/career/diagnostics", label: "Diagnostics", desc: "Interests, abilities, thinking style", icon: Compass },
  { href: "/career/profile", label: "Profile", desc: "Your AI profile and priorities", icon: User },
  { href: "/career/recommendations", label: "Recommendations", desc: "5 to 10 career scenarios with explanations", icon: Lightbulb },
];

export default function CareerPage() {
  const { diagnosticsCompleted } = useStore();

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="mb-2 text-2xl font-bold text-slate-800">Career Guidance</h1>
      <p className="mb-8 text-slate-600">
        Discover your profile and get explainable career recommendations.
      </p>
      <div className="space-y-4">
        {links.map(({ href, label, desc, icon: Icon }) => (
          <Link key={href} href={href} className="card-soft flex items-center gap-4 p-5 transition hover:border-brand-300">
            <div className="rounded-full bg-brand-100 p-3">
              <Icon className="h-6 w-6 text-brand-600" />
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="font-semibold text-slate-800">{label}</h2>
              <p className="text-sm text-slate-500">{desc}</p>
            </div>
            <ChevronRight className="h-5 w-5 text-slate-400" />
          </Link>
        ))}
      </div>
      {!diagnosticsCompleted && (
        <p className="mt-6 text-center text-sm text-slate-500">
          Start with <Link href="/career/diagnostics" className="font-medium text-brand-600 hover:underline">Diagnostics</Link> to build your profile.
        </p>
      )}
    </div>
  );
}
