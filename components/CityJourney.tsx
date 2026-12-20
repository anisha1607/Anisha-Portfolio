"use client";

import { useState } from "react";
import { about } from "@/content/site";

const landmarks: Record<string, string> = {
  Mumbai: "M7 39V17H17V13H39V17H49V39M8 17Q12 6 16 17M40 17Q44 6 48 17M17 13Q28 -2 39 13M20 39V30Q20 23 28 19Q36 23 36 30V39M12 23V31M44 23V31M2 44Q8 41 14 44T26 44T38 44T50 44",
  Vellore: "M5 39V20H18V13H38V20H51V39M18 39V20M38 20V39M23 39V29Q28 20 33 29V39M28 13V3L37 6L28 9M10 25V33M14 25V33M42 25V33M46 25V33",
  Bangalore: "M5 39V24H16V20H40V24H51V39M20 20V15H36V20M22 15Q21 9 28 6Q35 9 34 15M28 6V2M7 24Q10 13 14 24M42 24Q46 13 49 24M10 29V35M46 29V35M18 26H38M20 27V39M25 27V39M31 27V39M36 27V39",
  "New York": "M4 39V23H12V32H18V17H21V10H24V3M24 10H27V17H30V39M35 39V23H41V15L48 10V39M22 22V32M26 22V32M41 27V34M45 19V34",
};

export function CityJourney() {
  const [selected, setSelected] = useState(0);
  return (
    <section aria-label="My journey" className="mt-6">
      <div className="relative grid grid-cols-4">
        <svg aria-hidden className="absolute inset-x-[12.5%] top-[50px] h-6 w-3/4" viewBox="0 0 300 24" fill="none" preserveAspectRatio="none" stroke="currentColor">
          <path d="M0 12Q50-6 100 12T200 12T300 12" className="text-acc/45" strokeDasharray="3 3" />
          <path d="M0 12Q50-6 100 12T200 12T300 12" className="text-acc motion-safe:transition-all motion-safe:duration-500" pathLength="3" strokeWidth="2" strokeDasharray="3" style={{ strokeDashoffset: 3 - selected }} />
        </svg>
        {about.journey.map(({ city }, i) => (
          <button key={city} type="button" aria-pressed={i === selected} onClick={() => setSelected(i)}
            className="group relative flex flex-col items-center gap-2 rounded-xl text-[11px] font-semibold text-mut hover:text-acc aria-pressed:text-acc sm:text-[13px]">
            <svg aria-hidden viewBox="0 0 56 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round"
              className="h-12 w-14 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-aria-pressed:-translate-y-1 motion-safe:group-aria-pressed:scale-110">
              <circle cx="28" cy="24" r="21" stroke="none" className={["fill-peach", "fill-mint", "fill-lav", "fill-sky"][i]} />
              <path d={`M2 39H54 ${landmarks[city]}`} />
            </svg>
            <span className="h-3 w-3 rounded-full border-2 border-acc bg-card" />
            {city}
          </button>
        ))}
        <span aria-hidden className="pointer-events-none absolute top-14 grid w-1/4 justify-items-center motion-safe:transition-transform motion-safe:duration-500"
          style={{ transform: `translateX(${selected * 100}%)` }}>
          <span className="h-3 w-3 rounded-full bg-acc ring-4 ring-lav" />
        </span>
      </div>
      <p className="mt-5 min-h-28 rounded-2xl bg-card/70 px-5 py-4 text-sm leading-relaxed" aria-live="polite">
        <span key={selected} className="rise block"><strong className="kicker mb-1 block">{about.journey[selected].chapter}</strong>{about.journey[selected].note}</span>
      </p>
    </section>
  );
}
