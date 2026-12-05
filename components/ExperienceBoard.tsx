"use client";

import { useRef, useState } from "react";
import { asset } from "@/content/site";
import { jobs, tintBg } from "@/content/work";
import { JobCard } from "./Cards";
import { Reveal } from "./Reveal";

const first = 2022;
const last = 2027;
const months = (last - first) * 12;
const at = (ym: string) => {
  const [y, m] = ym.split("-").map(Number);
  return (((y - first) * 12 + (m - 1)) / months) * 100;
};

// bars that overlap in time go on different rows
const rows = (() => {
  const ends: number[] = [];
  return [...jobs]
    .filter((j) => j.start && j.end)
    .sort((a, b) => a.start!.localeCompare(b.start!))
    .map((j) => {
      const from = at(j.start!);
      const to = Math.max(at(j.end!) + 100 / months, from + 4);
      let row = ends.findIndex((e) => e <= from);
      if (row < 0) row = ends.length;
      ends[row] = to + 1;
      return { job: j, from, width: to - from, row };
    });
})();
const rowCount = Math.max(...rows.map((r) => r.row)) + 1;

/** A timeline you can point at, wired to the job cards below it. */
export function ExperienceBoard() {
  const [hot, setHot] = useState<string | null>(null);
  const cards = useRef<Record<string, HTMLDivElement | null>>({});

  const jump = (slug: string) => {
    setHot(slug);
    cards.current[slug]?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <>
      <div className="tile hidden bg-card/80 shadow-soft backdrop-blur sm:block" onMouseLeave={() => setHot(null)}>
        <div className="relative" style={{ height: rowCount * 52 }}>
          {Array.from({ length: last - first }, (_, i) => (
            <span key={i} className="absolute inset-y-0 border-l border-dashed border-line" style={{ left: `${(i / (last - first)) * 100}%` }} />
          ))}
          {rows.map(({ job, from, width, row }) => (
            <button
              key={job.slug}
              type="button"
              onMouseEnter={() => setHot(job.slug)}
              onFocus={() => setHot(job.slug)}
              onClick={() => jump(job.slug)}
              aria-label={`${job.name}, ${job.period}`}
              className={`absolute flex h-11 items-center gap-2 overflow-hidden rounded-full px-2 text-left text-sm font-semibold transition duration-300 ${tintBg[job.tint]} ${
                hot === job.slug ? "z-10 scale-110 shadow-lift" : hot ? "opacity-40" : "shadow-soft"
              }`}
              style={{ left: `${from}%`, minWidth: `${width}%`, top: row * 52 }}
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white p-1.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {job.logo ? <img src={asset(job.logo)} alt="" className="h-full w-full object-contain" /> : job.emoji}
              </span>
              <span className={`whitespace-nowrap pr-2 ${hot === job.slug || width > 14 ? "" : "hidden"}`}>{job.name}</span>
            </button>
          ))}
        </div>
        <div className="relative mt-2 h-5 font-mono text-xs text-mut">
          {Array.from({ length: last - first }, (_, i) => (
            <span key={i} className="absolute" style={{ left: `${(i / (last - first)) * 100}%` }}>
              {first + i}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 space-y-4">
        {jobs.map((e, i) => (
          <Reveal key={e.slug} delay={i * 80}>
            <div
              ref={(el) => {
                cards.current[e.slug] = el;
              }}
              onMouseEnter={() => setHot(e.slug)}
              onMouseLeave={() => setHot(null)}
              className={`rounded-tile transition duration-300 ${hot === e.slug ? "ring-4 ring-acc/40" : ""}`}
            >
              <JobCard entry={e} />
            </div>
          </Reveal>
        ))}
      </div>
    </>
  );
}
