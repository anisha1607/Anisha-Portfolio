"use client";

import { useState } from "react";
import { CalendarPlus, ScanLine, Share2 } from "lucide-react";
import { scenes } from "@/content/scenes";
import { ticketExample } from "@/content/demos";
import { Headphones } from "./BuyWiseDemo";
import { Street } from "./CityDemo";
import { Concert, Paths } from "./TicketDemo";
import { Chip } from "./ProjectPreview";
import "./demos.css";

function Papers({ step }: { step: number }) {
  return (
    <>
      {[-1, 1, 0].map(i => (
        <g key={i} className="study-sheet" style={{ transform: `translateX(${i * [94, 46, 9][step]}px) rotate(${i * [9, 5, 2][step]}deg)` }}>
          <rect x="127" y="15" width="126" height="155" rx="8" fill="#fffaf3" />
          <path d="M142 34h53m-53 10h82" strokeWidth="4" />
          <path d="M142 59h94v51h-94z" fill="#d3eafa" />
          <path d="M151 97l25-16 16 8 32-21" stroke="#7354ad" strokeWidth="4" />
          <rect x="139" y="121" width="97" height="11" stroke="none" fill={step ? "#ffcb85" : "none"} />
          <path d="M144 126h85m-85 11h64m-64 11h83" />
        </g>
      ))}
      {step === 1 && <g className="scene-accent">
        <path d="M246 123l36 36" strokeWidth="14" />
        <circle cx="223" cy="100" r="35" fill="#b7e8fb" fillOpacity=".6" strokeWidth="6" />
        <path d="M200 101q3-18 19-22" stroke="white" strokeWidth="5" />
      </g>}
      {step === 2 && <g className="scene-accent">
        <path d="M237 126h46V83" strokeDasharray="4 5" />
        <circle cx="283" cy="70" r="21" fill="#8bdcbc" />
        <path d="m273 70 7 7 13-15" strokeWidth="4" />
      </g>}
    </>
  );
}

function Customer({ step }: { step: number }) {
  return (
    <>
      <rect x="65" y="29" width="249" height="134" rx="16" fill="#bfafe9" />
      <rect x="65" y="23" width="249" height="134" rx="16" fill="#fffdf7" />
      <circle cx="125" cy="82" r="38" fill="#ffdbac" />
      <circle cx="125" cy="72" r="13" fill="#fffaf1" />
      <path d="M103 111a22 22 0 0 1 44 0q-22 17-44 0Z" fill="#947ccc" />
      <path d="M96 134h58m31-85h62" strokeWidth="5" />
      <g key={step} className="scene-accent">
        {step === 0 && <>
          <path d="M185 71h101m-101 25h101m-101 25h101" opacity=".18" />
          <path d="m185 77 24 6 21-12 27 32 29 16" stroke="#b95458" strokeWidth="4" />
          <circle cx="286" cy="119" r="6" fill="#ffa991" />
        </>}
        {step === 1 && <>
          <path d="M232 67v67" />
          <path d="M232 71h57v13h-57zm0 42h32v13h-32z" fill="#ee9a7e" />
          <path d="M232 92h-41v13h41Z" fill="#99dabe" />
        </>}
        {step === 2 && <>
          <rect x="181" y="69" width="108" height="65" rx="8" fill="#c1eedb" />
          <path d="m184 73 51 37 51-37m-102 57 36-30m66 30-36-30" />
          <circle cx="285" cy="126" r="17" fill="#fff2ba" />
          <path d="m278 125 5 6 10-11" strokeWidth="3" />
        </>}
      </g>
    </>
  );
}

function Guard({ step }: { step: number }) {
  return (
    <>
      <path d="M26 63h91v51H62l-21 16v-16H26Z" fill="#fef9ee" />
      <path d="M41 81h59m-59 14h37" />
      <path d="M117 88h69m12 0c54 0 24-57 83-57m-83 57h83m-83 0c54 0 24 57 83 57" opacity=".35" strokeDasharray="5 6" />
      <path key={step} pathLength="1" className="scene-route" d={["M117 88h81c54 0 24-57 83-57", "M117 88h164", "M117 88h81c54 0 24 57 83 57"][step]} stroke="#8660cf" strokeWidth="5" />
      <path d="M177 45q19 14 40 15v29q0 27-40 46-40-19-40-46V60q21-1 40-15Z" fill="#bda7ed" />
      <path d="m159 88 12 12 22-25" strokeWidth="5" />
      {["#9ae1c3", "#ffbe96", "#ffc2da"].map((fill, i) => <circle key={i} cx="304" cy={31+i*57} r="22" fill={i === step ? fill : "#fffaf3"} />)}
      <path d="M294 27h20m-20 9h13m-13 52h20m-10 48v18m-9-9h18" strokeWidth="4" />
    </>
  );
}

function Illustration({ slug, step }: { slug: string; step: number }) {
  if (slug === "urbanspot-ai") return <div className="demo-street"><Street stop={step === 2 ? 2 : 0} chosen={step} /></div>;
  if (slug === "buywise") return (
    <div className="buywise-demo review-flow" data-comfort={step === 2}>
      <span key={`tone-${step}`}>{["Clear sound", "Sound", "Fit"][step]}</span>
      <Headphones />
      <span key={step}>{["Tight fit", "Comfort", "Essential"][step]}</span>
    </div>
  );
  if (slug === "scriptsim") return (
    <div className="ticket-screen">
      <Concert admitted={step === 2} />
      <div className="ticket-actions" aria-hidden>
        {[CalendarPlus, ScanLine, Share2].map((Icon, i) => (
          <span key={i} className={step === 1 && i !== 1 ? "bg-peach" : "bg-white"}>
            <Icon size={16} />{step === 2 && ticketExample.actions[i]}
          </span>
        ))}
      </div>
      <Paths key={step} labels={step === 2} />
    </div>
  );
  if (slug === "vllm-int8") return (
    <div className="kernel-study" key={step}>
      <Chip full={step === 2} />
      {step === 0 && <Chip full={false} />}
    </div>
  );
  return (
    <svg aria-hidden viewBox="0 0 380 185" fill="none" stroke="#413454" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      {slug === "steel-slag" ? <Papers step={step} /> : slug === "churn-doctor" ? <Customer step={step} /> : <Guard step={step} />}
    </svg>
  );
}

export function StoryScene({ slug }: { slug: string }) {
  const [step, setStep] = useState(0);
  const options = scenes[slug];
  if (!options) return null;
  return (
    <div className="story-scene" style={{ viewTransitionName: `work-${slug}` }}>
      <div className="story-art" aria-hidden><Illustration slug={slug} step={step} /></div>
      <div className="scene-picker" role="group" aria-label="Illustrated walkthrough">
        {options.map(({ label }, i) => (
          <button type="button" key={label} aria-pressed={i === step} onClick={() => setStep(i)}>{label}</button>
        ))}
      </div>
      <p className="mt-3 text-sm leading-relaxed" aria-live="polite">{options[step].note}</p>
    </div>
  );
}
