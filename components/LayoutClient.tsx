"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import { LayoutDashboard, GraduationCap, Building2, Map, MessageCircle } from "lucide-react";

const nav = [
  { href: "/", label: "Home" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/career", label: "Career" },
  { href: "/universities", label: "Universities" },
  { href: "/roadmap", label: "Roadmap" },
  { href: "/mentor", label: "Mentor" },
];

export function LayoutClient({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-10 border-b border-slate-200/80 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2 font-semibold text-slate-800">
            <GraduationCap className="h-6 w-6 text-brand-500" />
            EduPath AI
          </Link>
          <nav className="flex items-center gap-1">
            {nav.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={clsx(
                  "rounded-lg px-3 py-2 text-sm font-medium transition",
                  pathname === href || (href !== "/" && pathname.startsWith(href))
                    ? "bg-brand-50 text-brand-700"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-800"
                )}
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t border-slate-200/80 bg-slate-50 py-4 text-center text-sm text-slate-500">
        EduPath AI — From self-discovery to admission. Hackathon prototype.
      </footer>
    </div>
  );
}
