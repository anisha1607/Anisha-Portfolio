"use client";

import { useEffect, useRef, useState } from "react";
import { entries } from "@/content/work";

// one fact per bubble: the headline number of the six most recent things with numbers
const facts = entries
  .filter((e) => e.metrics.length)
  .slice(0, 6)
  .map((e) => ({ slug: e.slug, emoji: e.emoji, text: `${e.metrics[0].value} ${e.metrics[0].label}`, from: e.name }));

// where each bubble floats around the photo
const spots = [
  "left-[-6%] top-[6%]",
  "right-[-7%] top-[22%]",
  "left-[-10%] top-[46%]",
  "right-[-4%] bottom-[12%]",
  "left-[8%] bottom-[-5%]",
  "right-[26%] top-[-7%]",
];

/** Floating bubbles around the hero photo. Pop one and it tells you a number. */
export function Bubbles() {
  const [popped, setPopped] = useState<string[]>([]);
  const [fact, setFact] = useState<(typeof facts)[number] | null>(null);

  const touched = useRef(false);

  const pop = (f: (typeof facts)[number]) => {
    touched.current = true;
    setPopped((p) => (p.includes(f.slug) ? p : [...p, f.slug]));
    setFact(f);
  };

  // pop the first one by itself so it is obvious what they do
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => {
      if (touched.current) return;
      setPopped([facts[0].slug]);
      setFact(facts[0]);
    }, 2200);
    return () => clearTimeout(t);
  }, []);

  // when every bubble is gone, blow a fresh set
  useEffect(() => {
    if (popped.length < facts.length) return;
    const t = setTimeout(() => setPopped([]), 2600);
    return () => clearTimeout(t);
  }, [popped]);

  return (
    <>
      {facts.map((f, i) => (
        <button
          key={f.slug}
          type="button"
          onClick={() => pop(f)}
          disabled={popped.includes(f.slug)}
          aria-label={`${f.from}: ${f.text}`}
          className={`absolute z-10 grid h-14 w-14 place-items-center rounded-full border-2 border-white/80 bg-card/70 text-2xl shadow-soft backdrop-blur-sm hover:!scale-125 ${spots[i]} ${
            popped.includes(f.slug) ? "bubble-pop pointer-events-none" : "bubble"
          }`}
          style={{ "--float": `${3.4 + i * 0.5}s`, animationDelay: popped.includes(f.slug) ? undefined : `${i * 0.3}s` } as React.CSSProperties}
        >
          <span aria-hidden>{f.emoji}</span>
        </button>
      ))}
      <p aria-live="polite" className="absolute -bottom-16 left-1/2 z-10 w-[min(92vw,360px)] -translate-x-1/2 text-center">
        {fact && (
          <span key={fact.slug} className="pop-in inline-block rounded-2xl bg-card px-4 py-2.5 text-sm shadow-lift">
            <span aria-hidden>{fact.emoji}</span> <b>{fact.text}</b> <span className="text-mut">· {fact.from}</span>
          </span>
        )}
      </p>
    </>
  );
}
