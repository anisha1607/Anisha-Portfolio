"use client";

import { useState } from "react";
import { buyWiseExample as example } from "@/content/demos";
import { Stat } from "./Stat";

export function Headphones() {
  return (
    <svg className="demo-headphones" aria-hidden viewBox="0 0 340 188" fill="none" stroke="#39314f"
      strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="170" cy="172" rx="73" ry="5" fill="#463160" opacity=".12" stroke="none" />
      <path d="M97 115V87a73 73 0 0 1 146 0v28h-13V87a60 60 0 1 0-120 0v28Z" fill="#fff4da" />
      <path d="M93 76a78 78 0 0 1 154 0l-21 4a57 57 0 0 0-112 0Z" fill="#b6a0e6" />
      <path d="M99 66a73 73 0 0 1 139-3" stroke="#f9f0ff" strokeWidth="4" />
      {[false, true].map(right => (
        <g key={String(right)} transform={right ? "translate(340 0) scale(-1 1)" : undefined}>
          <rect x="93" y="70" width="21" height="12" rx="4" fill="#ffca8b" />
          <g className="demo-cup">
            <g transform="rotate(-14 112 108)">
              <rect x="86" y="97" width="43" height="61" rx="20" fill="#b6a0e6" />
              <path d="M93 121v-5q0-12 13-12" stroke="white" strokeWidth="4" />
              <rect x="106" y="91" width="28" height="72" rx="13" fill="#e5dafe" />
              <rect x="119" y="90" width="22" height="74" rx="10" fill="#554874" />
              <path d="M126 101v50" stroke="#9787bf" />
              <circle cx="98" cy="132" r="4" fill="#ffda98" />
            </g>
          </g>
          <g className="demo-pressure" stroke="#b55031" strokeWidth="4">
            <path d="M50 126h21m-12-12 12 12-12 12" />
          </g>
          <g className="demo-sound" stroke="#357563" strokeWidth="5">
            {[8, 22, 42, 24, 12].map((h, i) => (
              <path key={i} d={`M${25 + i * 11} ${125 - h / 2}v${h}`} style={{ animationDelay: `${i * 75}ms` }} />
            ))}
          </g>
        </g>
      ))}
    </svg>
  );
}

export function BuyWiseDemo() {
  const [comfort, setComfort] = useState(false);
  return (
    <div className="buywise-demo" data-comfort={comfort}>
      <figure className="demo-review">
        <Headphones />
        <figcaption className="text-xs font-bold uppercase tracking-widest text-mut">Sample review</figcaption>
        <blockquote className="mt-1 text-base font-semibold">
          &ldquo;<span>{example.sound}</span>{" "}<span>{example.comfort}</span>&rdquo;
        </blockquote>
      </figure>
      <fieldset>
        <legend className="mb-3 text-sm font-bold">{example.question}</legend>
        <div className="grid grid-cols-2 gap-2">
          {["Sound", "Comfort"].map((label, i) => (
            <label className="demo-choice" key={label}>
              <input type="radio" name="priority" className="sr-only" checked={comfort === (i === 1)} onChange={() => setComfort(i === 1)} />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
      <div aria-live="polite" aria-atomic="true" className="demo-result">
        {comfort ? <Stat metric={example.penalty} inline /> : <strong>No extra penalty</strong>}
        <p>{comfort ? example.miss : example.match}</p>
      </div>
    </div>
  );
}
