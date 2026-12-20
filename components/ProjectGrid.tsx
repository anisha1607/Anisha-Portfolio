"use client";

import { useEffect, useState } from "react";
import { demos } from "@/content/demos";
import { roles, type Role } from "@/content/site";
import { projects } from "@/content/work";
import { ProjectCard } from "./Cards";
import { Reveal } from "./Reveal";

export function ProjectGrid() {
  const [role, setRole] = useState<Role | null>(null);
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("role");
    setRole(roles.find(r => r.id === requested)?.id ?? null);
  }, []);

  function filter(next: Role | null) {
    const url = new URL(window.location.href);
    if (next) url.searchParams.set("role", next);
    else url.searchParams.delete("role");
    window.history.replaceState(null, "", url);
    setRole(next);
  }
  // Pair the full demos separately from the shorter metric previews.
  const interactive = (slug: string) => demos.some(demo => demo.slug === slug);
  const shown = projects.filter(p => !role || p.lens.includes(role))
    .sort((a, b) => Number(interactive(b.slug)) - Number(interactive(a.slug)));

  return (
    <>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects by role">
        <span className="mr-1 text-sm font-semibold text-mut">Hiring for:</span>
        {[{ id: null, label: "Any role" }, ...roles].map((r) => (
          <button
            key={r.label}
            type="button"
            aria-pressed={role === r.id}
            onClick={() => filter(r.id)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              role === r.id ? "bg-ink text-bg" : "bg-card text-acc shadow-soft hover:-translate-y-0.5"
            }`}
          >
            {r.label}
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm text-mut" aria-live="polite">
        {role ? `${shown.length} of ${projects.length} projects are most relevant to this role.` : `All ${projects.length} projects.`}
      </p>
      <div className="mt-5 grid gap-6 md:grid-cols-2">
        {shown.map((p, i) => (
          <Reveal key={`${role}-${p.slug}`} delay={(i % 2) * 90}
            className={`flex min-w-0 ${p.slug === "scriptsim" ? "md:col-span-2" : ""}`}>
            <ProjectCard entry={p} />
          </Reveal>
        ))}
      </div>
    </>
  );
}
