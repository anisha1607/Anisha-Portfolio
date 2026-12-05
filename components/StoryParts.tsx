"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { Entry } from "@/content/work";

const voices = [
  { id: "kid", label: "a five-year-old", icon: "🧸" },
  { id: "recruiter", label: "a recruiter", icon: "💼" },
  { id: "engineer", label: "an engineer", icon: "🛠️" },
] as const;

/** The same project, explained three ways. */
export function Explain({ entry }: { entry: Entry }) {
  const [voice, setVoice] = useState<(typeof voices)[number]["id"]>("recruiter");
  const text = voice === "engineer" ? entry.what : entry.eli[voice];

  return (
    <div className="mt-6">
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Choose who this is explained to">
        <span className="text-sm font-semibold text-mut">Explain it to</span>
        {voices.map((v) => (
          <button
            key={v.id}
            type="button"
            aria-pressed={voice === v.id}
            onClick={() => setVoice(v.id)}
            className={`rounded-full px-3.5 py-1.5 text-sm font-semibold transition duration-200 hover:-rotate-2 hover:scale-105 ${
              voice === v.id ? "bg-ink text-bg" : "bg-card/80 text-ink"
            }`}
          >
            <span aria-hidden>{v.icon}</span> {v.label}
          </button>
        ))}
      </div>
      <p key={voice} className="rise mt-4 max-w-2xl text-xl leading-relaxed sm:text-[22px]" aria-live="polite">
        {text}
      </p>
    </div>
  );
}

/** Pick one item on the left, read it on the right. Keeps long text to one piece at a time. */
export function Picker({ items }: { items: { title: string; body: string }[] }) {
  const [i, setI] = useState(0);
  return (
    <div className="grid gap-3 md:grid-cols-[260px_1fr]">
      <div className="flex gap-2 overflow-x-auto md:flex-col md:overflow-visible" role="tablist">
        {items.map((it, n) => (
          <button
            key={it.title}
            type="button"
            role="tab"
            aria-selected={i === n}
            onClick={() => setI(n)}
            onMouseEnter={() => setI(n)}
            className={`shrink-0 rounded-2xl px-4 py-3 text-left font-semibold transition duration-300 ${
              i === n ? "bg-ink text-bg shadow-lift md:translate-x-1" : "bg-card text-ink shadow-soft"
            }`}
          >
            {it.title}
          </button>
        ))}
      </div>
      <div key={i} role="tabpanel" className="rise rounded-2xl bg-card p-6 text-lg leading-relaxed shadow-soft">
        {items[i].body}
      </div>
    </div>
  );
}

/** Decisions as questions. Each card opens to show the reasoning. */
export function Twists({ items }: { items: { choice: string; why: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {items.map((d, n) => (
        <button
          key={d.choice}
          type="button"
          aria-expanded={open === n}
          onClick={() => setOpen(open === n ? null : n)}
          className={`group rounded-2xl p-5 text-left transition duration-300 hover:-translate-y-0.5 ${
            open === n ? "bg-card shadow-lift" : "bg-card/70 shadow-soft"
          }`}
        >
          <span className="flex items-start justify-between gap-3">
            <span className="font-semibold leading-snug">{d.choice}</span>
            <span
              className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-bold transition ${
                open === n ? "bg-ink text-bg" : "bg-lav text-acc group-hover:rotate-6"
              }`}
            >
              {open === n ? "because" : "why?"}
            </span>
          </span>
          {open === n && <span className="rise mt-3 block leading-relaxed text-mut">{d.why}</span>}
        </button>
      ))}
    </div>
  );
}

/** A list that shows its first few lines and opens for the rest. */
export function Details({ items, label }: { items: string[]; label: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mt-4">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="inline-flex items-center gap-1.5 rounded-full bg-card px-4 py-2 text-sm font-semibold text-acc shadow-soft transition hover:scale-105"
      >
        {open ? "Okay, that's enough detail" : label}
        <ChevronDown className={`h-4 w-4 transition ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <ol className="mt-4 space-y-2">
          {items.map((b, n) => (
            <li key={b} className="rise flex gap-3 rounded-2xl bg-card p-4 leading-relaxed shadow-soft" style={{ animationDelay: `${n * 60}ms` }}>
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-lav font-mono text-xs font-bold text-acc">{n + 1}</span>
              <span>{b}</span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
