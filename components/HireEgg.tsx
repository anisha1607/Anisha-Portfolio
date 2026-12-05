"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";

const colors = ["#C9B8FF", "#FFC2A6", "#A9EBCB", "#FFE48A", "#F9A8C9", "#A9D2FF"];

export function HireEgg() {
  const [burst, setBurst] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    let buf = "";
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
      buf = (buf + e.key.toLowerCase()).slice(-4);
      if (buf === "hire") setBurst((b) => b + 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!burst) return;
    const t = setTimeout(() => setBurst(0), 5000);
    return () => clearTimeout(t);
  }, [burst]);

  if (!burst) return null;

  return (
    <>
      {!reduced &&
        Array.from({ length: 48 }, (_, i) => (
          <span
            key={`${burst}-${i}`}
            className="confetti"
            style={
              {
                left: `${(i * 37) % 100}%`,
                background: colors[i % colors.length],
                "--dx": `${((i * 53) % 160) - 80}px`,
                "--rot": `${((i * 97) % 720) - 360}deg`,
                "--dur": `${2.2 + ((i * 13) % 20) / 10}s`,
                animationDelay: `${(i % 12) * 0.05}s`,
              } as React.CSSProperties
            }
          />
        ))}
      <div
        role="status"
        className="rise fixed bottom-6 left-1/2 z-[70] w-[min(92vw,420px)] -translate-x-1/2 rounded-3xl bg-ink px-6 py-4 text-center text-bg shadow-lift"
      >
        <p className="font-display text-2xl">Good instinct.</p>
        <p className="mt-1 text-sm opacity-80">
          The next step is an email: <a className="underline" href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      </div>
    </>
  );
}
