"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { jobs, projects } from "@/content/work";

const lines: Record<string, string[]> = {
  "/": [`Hi, I'm Blob. I have no job. Anisha has had ${jobs.filter((j) => j.kind === "experience").length}.`, "The question box up there actually answers things. I just stare."],
  "/experience": ["Hover a number. It tells you where it came from. Unlike me.", "Each row opens into a story. With chapters and everything."],
  "/projects": [`${projects.length} projects. I counted. Twice.`, "Pick a role up top and watch the cards shuffle."],
  "/about": ["Point at a skill. Things light up. I clapped.", "Runner-up at CASE 2026. I have never been runner-up at anything."],
  "/ask": ["Ask it something hard. It admits when it doesn't know.", "Open \"How this was found\". It shows its homework."],
  "/work": ["Try the 🧸 button. That's the version I understand.", "Arrow keys turn the page. Fancy, right?", "Finish the story. Something happens at the end."],
};
const anywhere = ["Type the word hire. Anywhere. Trust me.", "99.6% of chatbot messages get no feedback. I feel that.", "Boop."];

/** A small blob in the corner. Its eyes follow the pointer and it has opinions. */
export function Buddy() {
  const path = usePathname() || "/";
  const pupils = useRef<(HTMLSpanElement | null)[]>([]);
  const body = useRef<HTMLButtonElement>(null);
  const [said, setSaid] = useState<string | null>(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const r = body.current?.getBoundingClientRect();
      if (!r) return;
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const d = Math.min(1, Math.hypot(dx, dy) / 220);
      const a = Math.atan2(dy, dx);
      pupils.current.forEach((p) => p && (p.style.transform = `translate(${Math.cos(a) * 4 * d}px, ${Math.sin(a) * 4 * d}px)`));
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useEffect(() => setSaid(null), [path]);

  useEffect(() => {
    if (!said) return;
    const t = setTimeout(() => setSaid(null), 5000);
    return () => clearTimeout(t);
  }, [said]);

  function talk() {
    const key = Object.keys(lines).find((k) => (k === "/" ? path === "/" : path.startsWith(k))) ?? "/";
    const pool = [...lines[key], ...anywhere];
    setSaid(pool[n % pool.length]);
    setN(n + 1);
  }

  return (
    <div className="fixed bottom-5 left-5 z-40 hidden items-end gap-3 md:flex">
      <button
        ref={body}
        type="button"
        onClick={talk}
        aria-label="Blob, the site mascot. Press for a comment."
        className="buddy relative h-16 w-[72px] bg-lav shadow-lift transition duration-300 hover:scale-110 active:scale-90"
      >
        <span className="absolute left-1/2 top-[22px] flex -translate-x-1/2 gap-2">
          {[0, 1].map((k) => (
            <span key={k} className="grid h-[18px] w-[18px] place-items-center rounded-full bg-card">
              <span
                ref={(el) => {
                  pupils.current[k] = el;
                }}
                className="block h-2 w-2 rounded-full bg-ink"
              />
            </span>
          ))}
        </span>
        <span className="absolute bottom-3 left-1/2 h-1.5 w-4 -translate-x-1/2 rounded-b-full bg-ink/70" />
      </button>
      {said && (
        <p role="status" className="rise mb-6 max-w-[230px] rounded-2xl rounded-bl-md bg-card px-4 py-3 text-sm font-medium shadow-lift">
          {said}
        </p>
      )}
    </div>
  );
}
