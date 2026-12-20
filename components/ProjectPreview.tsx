"use client";

import { useState } from "react";
import { ArrowRight, Check, CircleUser } from "lucide-react";
import { demos } from "@/content/demos";
import type { Entry, Metric } from "@/content/work";
import { ProjectDemo } from "./ProjectDemo";
import { Stat } from "./Stat";

const controls: Record<string, string[]> = {
  "vllm-int8": ["GPU kernel", "Whole model"],
  "steel-slag": ["Original", "Tuned", "Unseen questions"],
  "churn-doctor": ["Predict", "Explain", "Respond"],
  pace: ["Everyday conflict", "Out of scope", "Crisis"],
};

export function Chip({ full }: { full: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 132 108" className="w-[34%] max-w-[155px] shrink-0 text-acc">
      {Array.from({ length: 6 }, (_, i) => (
        <path key={i} stroke="currentColor" strokeOpacity=".5" fill="none"
          d={`M0 ${9 + i * 18} L21 ${29 + i * 10} H111 L132 ${9 + i * 18} M${41 + i * 10} 2V106`} />
      ))}
      <rect x="26" y="14" width="80" height="80" rx="11" className="fill-card stroke-acc" strokeWidth="2" />
      {Array.from({ length: 16 }, (_, i) => (
        <rect key={i} x={36 + (i % 4) * 16} y={24 + Math.floor(i / 4) * 16} width="12" height="12" rx="2"
          className={`transition-colors motion-reduce:!delay-0 ${full || i === 5 ? "fill-acc" : "fill-lav"}`} style={{ transitionDelay: `${i * 18}ms` }} />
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
              <span key={i} style={{ transitionDelay: `${i * 4}ms` }}
                className={`aspect-square rounded-[2px] transition-colors motion-reduce:!delay-0 ${i < parseInt(value) ? "bg-mint-ink" : "bg-card/85"}`} />
            ))}
          </div>
          <Reading metric={{ value, source: step === 2 ? m[2].source : m[1].source,
            label: `of ${step === 2 ? "held-out" : "tuning"} questions had an answer in the top five results` }} />
        </div>
      );
    }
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
  const demo = demos.find(d => d.slug === entry.slug);
  if (demo) return (
    <section aria-label={`${entry.name} example`} className="project-example p-4 lg:px-6">
      <h3 className="mb-3 text-xl">{demo.title}</h3>
      <ProjectDemo slug={demo.slug} />
    </section>
  );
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
