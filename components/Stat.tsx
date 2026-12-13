"use client";

import { useEffect, useRef, useState } from "react";
import { Info } from "lucide-react";
import { CountUp } from "./CountUp";
import type { Metric } from "@/content/work";

export function Stat({ metric, compact = false, inline = false, overlay = false, prefix }: { metric: Metric; compact?: boolean; inline?: boolean; overlay?: boolean; prefix?: string }) {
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
    <div ref={ref} className="relative min-w-0 flex-1" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        onClick={() => setOpen(true)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        aria-expanded={open}
        className="group block w-full text-left"
      >
        {prefix && <span className="text-sm">{prefix}{" "}</span>}
        <span className={inline ? "text-sm font-bold" : `block font-display leading-none ${compact ? "text-3xl lg:text-4xl" : "text-[42px] sm:text-5xl"}`}>
          {inline ? metric.value : <CountUp value={metric.value} />}
        </span>
        <span className={inline ? "text-sm" : "mt-2 flex items-start gap-1.5 text-sm text-mut"}>
          {" "}{metric.label}{" "}
          <Info className="inline-block h-3.5 w-3.5 shrink-0 align-middle text-acc opacity-60 transition group-hover:opacity-100" aria-hidden />
        </span>
        <span className="sr-only">Show where this number comes from</span>
      </button>
      {open && (
        <div
          role="note"
          className={`rise absolute z-30 max-w-sm rounded-2xl border border-line bg-card p-4 text-[13px] leading-relaxed text-ink shadow-lift ${
            inline || overlay ? "bottom-full left-0 mb-1 w-full" : compact ? "bottom-full right-0 mb-1 w-[min(245px,70vw)]" : "left-0 top-full mt-2 w-full"
          }`}
        >
          <span className="kicker mb-1 block">Where this comes from</span>
          {metric.source}
        </div>
      )}
    </div>
  );
}
