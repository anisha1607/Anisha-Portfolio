"use client";

import { useState } from "react";
import { ArrowRight, Check, CircleUser, FileSearch, Headphones, MapPin, MousePointer2, ShoppingBag } from "lucide-react";
import type { Entry, Metric } from "@/content/work";
import { Stat } from "./Stat";

const controls: Record<string, string[]> = {
  "vllm-int8": ["GPU kernel", "Whole model"],
  "steel-slag": ["Original", "Tuned", "Unseen questions"],
  scriptsim: ["Parallel browsers", "Issue report"],
  "churn-doctor": ["Predict", "Explain", "Respond"],
  "urbanspot-ai": ["City data", "Transit", "Review"],
  buywise: ["Preference", "Deal breaker"],
  pace: ["Everyday conflict", "Out of scope", "Crisis"],
};

function Chip({ full }: { full: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 132 108" className="w-[34%] max-w-[155px] shrink-0 text-acc">
      {Array.from({ length: 6 }, (_, i) => (
        <path key={i} stroke="currentColor" strokeOpacity=".5" fill="none"
          d={`M0 ${9 + i * 18} L21 ${29 + i * 10} H111 L132 ${9 + i * 18} M${41 + i * 10} 2V106`} />
      ))}
      <rect x="26" y="14" width="80" height="80" rx="11" className="fill-card stroke-acc" strokeWidth="2" />
      {Array.from({ length: 16 }, (_, i) => (
        <rect key={i} x={36 + (i % 4) * 16} y={24 + Math.floor(i / 4) * 16} width="12" height="12" rx="2"
          className={`transition-colors ${full || i === 5 ? "fill-acc" : "fill-lav"}`} style={{ transitionDelay: `${i * 18}ms` }} />
      ))}
    </svg>
  );
}

function Reading({ metric }: { metric: Metric }) {
  return <Stat key={metric.value} metric={metric} compact />;
}

function Preview({ entry, step }: { entry: Entry; step: number }) {
  const m = entry.metrics;
  switch (entry.slug) {
    case "vllm-int8":
      return (
        <div className="flex items-center gap-4 lg:gap-7">
          <Chip full={step === 1} />
          <Reading metric={step ? m[3] : { ...m[1], value: `Up to ${m[1].value}`, label: "faster with Triton than the original fused kernel" }} />
        </div>
      );
    case "steel-slag": {
      const [before, after] = m[1].value.split(" → ");
      const value = [before, after, m[2].value][step];
      return (
        <div className="flex items-center gap-5 lg:gap-8">
          <div aria-hidden className="grid w-[36%] max-w-[142px] shrink-0 grid-cols-10 gap-[3px]">
            {Array.from({ length: 100 }, (_, i) => (
              <span key={i} className={`aspect-square rounded-[2px] transition-colors ${i < parseInt(value) ? "bg-mint-ink" : "bg-card/85"}`} />
            ))}
          </div>
          <Reading metric={{ value, source: step === 2 ? m[2].source : m[1].source,
            label: `of ${step === 2 ? "held-out" : "tuning"} questions had an answer in the top five results` }} />
        </div>
      );
    }
    case "scriptsim":
      return step ? (
        <div className="rise mx-auto max-w-sm rounded-xl bg-card p-4 text-sm">
          <strong className="flex items-center gap-2"><FileSearch size={18} /> What goes into a ticket</strong>
          <p className="mt-2 leading-relaxed text-mut">Steps to reproduce, a screenshot, affected personas and severity. Duplicate issues get merged.</p>
        </div>
      ) : (
        <div className="rise grid grid-cols-2 gap-2 sm:grid-cols-4 md:grid-cols-2 lg:grid-cols-4">
          {["Child", "Older user", "Cautious user", "Power user"].map((label, i) => (
            <div key={label} className="rounded-lg bg-card p-2 text-center text-xs font-semibold shadow-soft">
              <div aria-hidden className="relative mb-2 flex h-8 flex-col justify-center gap-1 border-t-4 border-line lg:h-14">
                <span className="h-2 w-3/4 rounded bg-lav" /><span className="h-2 w-1/2 rounded bg-mint" />
                <MousePointer2 className="absolute fill-ink" size={16} style={{ left: `${[15, 48, 23, 60][i]}%`, top: `${[40, 10, 60, 30][i]}%` }} />
              </div>
              {label}
            </div>
          ))}
        </div>
      );
    case "churn-doctor":
      return (
        <div className="flex items-center gap-3">
          <CircleUser size={42} strokeWidth={1.3} className="shrink-0 text-acc" />
          <ArrowRight className="shrink-0" size={17} />
          <div key={step} className="rise flex-1 rounded-xl bg-card p-4 text-sm">
            <b>{["XGBoost", "SHAP", "Flan-T5"][step]}</b>
            <p className="mt-1 leading-relaxed text-mut">{[
              "Scores the risk of losing a customer from order history and complaints.",
              "Shows which customer features pushed the score up or down.",
              "Drafts a retention plan for the team to review.",
            ][step]}</p>
          </div>
        </div>
      );
    case "urbanspot-ai":
      return (
        <div className="flex items-center gap-4">
          <div aria-hidden className="relative w-[37%] shrink-0 overflow-hidden rounded-xl bg-card">
            <svg viewBox="0 0 145 116" className="w-full">
              <g transform="rotate(-25 72 58)" className="fill-sky">
                {Array.from({ length: 42 }, (_, i) => <rect key={i} x={(i % 6) * 35 - 28} y={Math.floor(i / 6) * 24 - 24} width="29" height="19" rx="2" />)}
              </g>
              {step > 0 && <path d="M32 -5L68 71Q72 77 80 74L149 42" fill="none" strokeWidth="4" className="stroke-acc" />}
            </svg>
            <MapPin size={22} className="absolute left-[41%] top-[36%] fill-peach" />
          </div>
          <p key={step} className="rise text-sm leading-relaxed"><b className="block">{["Market", "Access", "Critic agent"][step]}</b>
            {["Compare competition and demographics using city and Census data.", "Bring in MTA data to understand the local transit picture.", "Send the location recommendation back if the evidence disagrees."][step]}
          </p>
        </div>
      );
    case "buywise":
      return (
        <div className="flex items-center gap-4">
          <div className="grid aspect-square w-[28%] shrink-0 place-items-center rounded-full bg-card text-acc">
            <Headphones size={46} strokeWidth={1.5} />
          </div>
          <p key={step} className="rise text-sm leading-relaxed">
            <b className="mb-1 flex items-center gap-1.5"><ShoppingBag size={15} /> Example: comfort</b>
            {step ? "A failed deal breaker carries a fixed penalty, even if the sound gets great reviews." : "Comfort gets a weight. Better sound can still offset complaints about the fit."}
          </p>
        </div>
      );
    case "pace":
      return (
        <div key={step} className="rise flex flex-col gap-2 text-sm">
          <span className="self-start rounded-2xl rounded-bl-sm bg-card px-4 py-2">{["An argument about curfew", "A request for a diagnosis", "Signs of immediate distress"][step]}</span>
          <span className="inline-flex items-center gap-2 self-end rounded-2xl rounded-br-sm bg-ink px-4 py-2 text-bg">
            <Check size={16} />{["Draft a calmer message", "Decline the request", "Skip coaching and offer support"][step]}
          </span>
        </div>
      );
  }
}

export function ProjectPreview({ entry }: { entry: Entry }) {
  const [step, setStep] = useState(0);
  const labels = controls[entry.slug];
  if (!labels) return <p className="p-5">{entry.what}</p>;
  return (
    <div className="p-4 lg:px-6">
      <div className="grid min-h-[156px] items-center"><Preview entry={entry} step={step} /></div>
      <div role="group" aria-label={`${entry.name} preview`} className="mt-3 flex flex-wrap justify-center gap-1.5">
        {labels.map((label, i) => (
          <button key={label} type="button" aria-pressed={i === step} onClick={() => setStep(i)}
            className={`rounded-full px-3 py-2.5 text-xs font-semibold transition ${i === step ? "bg-ink text-bg" : "bg-card/75 hover:bg-card"}`}>
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
