"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronRight, Play } from "lucide-react";

type Step = { title: string; note: string };

/** A pipeline you can step through. It plays once when it scrolls into view, then follows clicks and hovers. */
export function Pipeline({ steps }: { steps: Step[] }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // start the walkthrough the first time the diagram is visible
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPlaying(true);
          io.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => {
      if (active < steps.length - 1) setActive(active + 1);
      else setPlaying(false);
    }, 1700);
    return () => clearTimeout(t);
  }, [playing, active, steps.length]);

  const pick = (i: number) => {
    setPlaying(false);
    setActive(i);
  };

  const replay = () => {
    setActive(0);
    setPlaying(true);
  };

  return (
    <div ref={ref}>
      <ol className="flex flex-col gap-2 lg:flex-row lg:items-center">
        {steps.map((step, i) => (
          <li key={step.title} className="flex flex-1 items-center gap-2">
            <button
              type="button"
              onClick={() => pick(i)}
              onMouseEnter={() => pick(i)}
              aria-pressed={active === i}
              className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left transition duration-300 lg:flex-col lg:items-start lg:gap-1 ${
                active === i
                  ? "bg-ink text-bg shadow-lift lg:-translate-y-1"
                  : i < active
                    ? "bg-card text-ink shadow-soft"
                    : "bg-card/60 text-mut"
              }`}
            >
              <span className={`font-mono text-[11px] ${active === i ? "opacity-70" : "text-acc"}`}>{String(i + 1).padStart(2, "0")}</span>
              <span className="font-semibold leading-snug">{step.title}</span>
            </button>
            {i < steps.length - 1 && (
              <ChevronRight className={`hidden h-4 w-4 shrink-0 transition lg:block ${i < active ? "text-acc" : "text-mut/40"}`} aria-hidden />
            )}
          </li>
        ))}
      </ol>

      <div className="mt-3 flex items-start gap-4 rounded-2xl bg-card p-5 shadow-soft" aria-live="polite">
        <span className={`mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-lav font-mono text-sm font-bold text-acc ${playing ? "pulse-ring" : ""}`}>
          {active + 1}
        </span>
        <div key={active} className="rise min-h-[3.5rem] flex-1">
          <p className="font-semibold">{steps[active].title}</p>
          <p className="mt-1 leading-relaxed text-mut">{steps[active].note}</p>
        </div>
        <button
          type="button"
          onClick={replay}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-lav px-3.5 py-2 text-xs font-semibold text-acc transition hover:scale-105"
        >
          <Play className="h-3 w-3" /> {playing ? "Playing" : "Replay"}
        </button>
      </div>
    </div>
  );
}
