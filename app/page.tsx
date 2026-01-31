import Link from "next/link";
import { GraduationCap, Compass, Building2, Map, ArrowRight } from "lucide-react";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <section className="mb-16 text-center">
        <div className="mb-6 flex justify-center">
          <GraduationCap className="h-16 w-16 text-brand-500" />
        </div>
        <h1 className="mb-4 text-4xl font-bold tracking-tight text-slate-800 sm:text-5xl">
          EduPath AI
        </h1>
        <p className="mx-auto mb-8 max-w-2xl text-lg text-slate-600">
          From self-discovery to university admission. One intelligent platform for career
          guidance, program matching, and a clear admission plan.
        </p>
        <Link
          href="/career/diagnostics"
          className="btn-primary inline-flex items-center gap-2 px-6 py-3 text-base"
        >
          Start your path <ArrowRight className="h-5 w-5" />
        </Link>
      </section>

      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Link
          href="/career"
          className="card-soft flex flex-col gap-3 p-6 transition hover:border-brand-300"
        >
          <Compass className="h-10 w-10 text-brand-500" />
          <h2 className="font-semibold text-slate-800">AI Career Guidance</h2>
          <p className="text-sm text-slate-600">
            Diagnostics, profile, and 5–10 explainable career scenarios.
          </p>
        </Link>
        <Link
          href="/universities"
          className="card-soft flex flex-col gap-3 p-6 transition hover:border-brand-300"
        >
          <Building2 className="h-10 w-10 text-brand-500" />
          <h2 className="font-semibold text-slate-800">Universities & Programs</h2>
          <p className="text-sm text-slate-600">
            Catalog, search, admission chance, favorites, and comparison.
          </p>
        </Link>
        <Link
          href="/roadmap"
          className="card-soft flex flex-col gap-3 p-6 transition hover:border-brand-300"
        >
          <Map className="h-10 w-10 text-brand-500" />
          <h2 className="font-semibold text-slate-800">Admission Planning</h2>
          <p className="text-sm text-slate-600">
            Personalized roadmap, timeline, checklists, and dynamic updates.
          </p>
        </Link>
        <Link
          href="/mentor"
          className="card-soft flex flex-col gap-3 p-6 transition hover:border-brand-300"
        >
          <GraduationCap className="h-10 w-10 text-brand-500" />
          <h2 className="font-semibold text-slate-800">AI Mentor</h2>
          <p className="text-sm text-slate-600">
            Ask doubts, change priorities, get next steps.
          </p>
        </Link>
      </section>
    </div>
  );
}
