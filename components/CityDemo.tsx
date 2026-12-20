import { useState } from "react";
import { cityExample as example } from "@/content/demos";
import { NightSky } from "./NightSky";

function Train() {
  return (
    <g className="city-car">
      <path d="M23 74h94" strokeWidth="6" />
      <rect x="12" y="39" width="116" height="34" rx="9" fill="#fffdf3" />
      <path d="M13 63h114v5H13z" fill="#e98c63" stroke="none" />
      {[20, 47, 65, 83, 110].map(x => (
        <rect className="lit-window" key={x} x={x} y="46" width="10" height="11" rx="2" fill="#7c86ad" />
      ))}
      {[33, 94].map(x => (
        <g key={x}>
          <rect x={x} y="44" width="13" height="28" rx="2" fill="#c6bde6" />
          <path d={`M${x + 6.5} 45v26`} strokeWidth="1" />
        </g>
      ))}
    </g>
  );
}

export function Street({ stop, chosen }: { stop: number; chosen: number }) {
  return (
    <svg aria-hidden viewBox="0 0 420 213" fill="none" stroke="#403958" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
      <rect width="420" height="213" fill="var(--street-sky, #dbeeff)" stroke="none" />
      <circle className="day-sky" cx="325" cy="36" r="23" fill="#ffda85" stroke="none" />
      <NightSky x={325} y={22} radius={17} />
      <path d="M0 80V28h26v13h28V19h38v26h23V28h27V9h17V3h7v6h17v40h31V24h45v17h32v11h52V28h36V10h31v32h10v38" fill="var(--street-far, #bfcae9)" stroke="none" />
      <path d="M0 82V54h62V36h27v26h64V37h46v28h40V45h28v21h67V39h21v21h42V30h23v52" fill="var(--street-near, #9baad4)" stroke="none" />
      <path className="night-sky" d="M62 26h22m-8 18h10m77 2h20m45-5h22m15 13h18m66-19h23m12-14h22" stroke="#ffd186" strokeWidth="3" strokeDasharray="2 6" />
      <path d="M139 22h35m-35 8h35m51 4h19m150-13h10" stroke="#eef4ff" strokeWidth="4" strokeDasharray="3 7" />
      <path d="M0 80h420v133H0z" fill="var(--street-wall, #f9e9cd)" stroke="none" />
      {example.stops.map(({ name }, i) => (
        <g key={name} transform={`translate(${i * 140} 0)`}>
          <rect x="31" y="89" width="80" height="96" fill={`var(--facade-${i}, ${["#e6a890", "#cab5ef", "#92c9bf"][i]})`} />
          {[42, 64, 86].map(x => (
            <g key={x}>
              <path className={x === 64 ? "" : "lit-window"} d={`M${x} 120v-17q7-7 14 0v17z`} fill="var(--street-near, #fef3d3)" />
              <path d={`M${x - 1} 112h16m-17 9h18`} strokeWidth="1.5" />
            </g>
          ))}
          <rect className={chosen === i ? "lit-window" : ""} x="39" y="145" width="38" height="31" rx="2" fill={chosen === i ? "#ffe69d" : "var(--street-near, #dfedfc)"} />
          {chosen === i && <path className="night-sky" d="M40 177h36l13 18H21Z" fill="#ffdf94" opacity=".35" stroke="none" />}
          <path d="M58 146v30M46 159l5-5m-3 12 6-6" stroke="#8c87ab" />
          <path d="M83 185v-39h19v39M88 170v4" fill="#fff5df" />
          <path d="M34 129h74l7 15H27Z" fill={chosen === i ? "#f08b62" : "#a899d2"} />
          <path d="M38 137h66" stroke="white" strokeWidth="12" strokeDasharray="9 11" strokeLinecap="butt" />
          <path d="M27 145h88v4H27Z" fill="#fdf7f4" />
          <path d="M6 89h10v96H6z" fill="#8d8caf" />
        </g>
      ))}
      <path d="M-10 137h30v48h-30M-8 133h31v12H-8" fill="#f8b481" />
      <circle cx="16" cy="128" r="14" fill="#ffd393" />
      <path d="M6 130c0-10 20-10 20 0q0 3-4 3H10q-4 0-4-3ZM12 124l2 3m4-3 2 3" fill="#fff3c1" />
      {[132, 274, 407].map(x => (
        <g key={x}>
          <path d={`M${x} 182v-25`} strokeWidth="4" />
          <ellipse cx={x} cy="143" rx="19" ry="27" fill="var(--tree, #87cab2)" />
          <path d={`M${x} 168v-25m-7 4 7 7 8-10`} />
        </g>
      ))}
      <path d="M0 185h420v28H0" fill="#868aaa" />
      <path d="M0 201h420" stroke="#fff0cf" strokeDasharray="22 18" strokeWidth="3" />
      <path d="M0 77h420v13H0M0 84h420" fill="#adaac9" />
      <g className="city-train" style={{ transform: `translateX(${stop * 140}px)` }}><Train /></g>
      <g className="city-pin" style={{ transform: `translateX(${chosen * 140}px)` }}>
        <g className="city-marker">
          <path d="M70 143C62 132 48 122 48 108a22 22 0 0 1 44 0c0 14-14 24-22 35Z" fill="#6044ae" stroke="#fff" strokeWidth="3" />
          <path d="M57 110c0-12 26-12 26 0q0 5-5 5H62q-5 0-5-5Z" fill="#ffe6a2" />
          <path d="m63 103 3 4m5-5 3 4" />
        </g>
      </g>
    </svg>
  );
}

export function CityDemo() {
  const [stop, setStop] = useState(0);
  // In this fictional street only West has a competitor. Pick the nearest other block.
  const chosen = stop === 0 ? 1 : stop;
  return (
    <div>
      <figure className="demo-street">
        <Street stop={stop} chosen={chosen} />
        <figcaption><strong>Sample street.</strong> {example.goal}</figcaption>
      </figure>
      <fieldset>
        <legend className="mb-3 text-sm font-bold">{example.question}</legend>
        <div className="grid grid-cols-3 gap-2">
          {example.stops.map(({ name }, i) => (
            <label className="demo-choice" key={name}>
              <input className="sr-only" type="radio" name="stop" checked={stop === i} onChange={() => setStop(i)} />
              {name}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="demo-result" aria-live="polite" aria-atomic="true">
        <strong>Best fit: {example.stops[chosen].name}</strong>
        <p>{example.stops[stop].reason}</p>
      </div>
    </div>
  );
}
