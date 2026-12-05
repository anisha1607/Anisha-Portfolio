"use client";

import { useEffect, useRef, useState } from "react";
import { Info } from "lucide-react";
import { CountUp } from "./CountUp";
import type { Metric } from "@/content/work";

export function Stat({ metric, className = "" }: { metric: Metric; className?: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  return (
    <div ref={ref} className={`relative ${className}`} onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        onClick={() => setOpen(true)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        aria-expanded={open}
        className="group block w-full text-left"
      >
        <span className="block font-display text-[42px] leading-none sm:text-5xl">
          <CountUp value={metric.value} />
        </span>
        <span className="mt-2 flex items-start gap-1.5 text-sm text-mut">
          {metric.label}
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-acc opacity-60 transition group-hover:opacity-100" aria-hidden />
        </span>
        <span className="sr-only">Show where this number comes from</span>
      </button>
      {open && (
        <div
          role="note"
          className="rise absolute left-0 top-full z-30 mt-2 w-64 rounded-2xl bg-card p-4 text-[13px] leading-relaxed text-ink shadow-lift"
        >
          <span className="kicker mb-1 block">Where this comes from</span>
          {metric.source}
        </div>
      )}
    </div>
  );
}
