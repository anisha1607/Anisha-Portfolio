"use client";

import { useState } from "react";
import { roles, type Role } from "@/content/site";
import { projects } from "@/content/work";
import { ProjectCard } from "./Cards";
import { Reveal } from "./Reveal";

export function ProjectGrid() {
  const [role, setRole] = useState<Role | null>(null);
  const shown = role ? projects.filter((p) => p.lens.includes(role)) : projects;

  return (
    <>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects by role">
        <span className="mr-1 text-sm font-semibold text-mut">Hiring for:</span>
        {[{ id: null, label: "Any role" }, ...roles].map((r) => (
          <button
            key={r.label}
            type="button"
            aria-pressed={role === r.id}
            onClick={() => setRole(r.id as Role | null)}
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
      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((p, i) => (
          <Reveal key={`${role}-${p.slug}`} delay={(i % 3) * 90} className="flex">
            <ProjectCard entry={p} />
          </Reveal>
        ))}
      </div>
    </>
  );
}
