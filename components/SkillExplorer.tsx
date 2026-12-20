"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { skills } from "@/content/site";
import { entries, tintBg } from "@/content/work";
import { RouteLink } from "./RouteLink";

// Match stack labels, not just project names or topics in the write-up.
const aliases: Record<string, string[]> = {
  R: [], Java: [],
  AWS: ["aws", "bedrock", "cloudwatch", "titan"],
  LLMs: ["llm", "gemini", "llama", "qwen", "flan", "generative ai"],
  NLP: ["nlp", "roberta", "bart", "vader"],
  RAG: ["rag", "reranker", "faiss", "bm25"],
  "Explainable AI": ["explainable ai", "shap", "feature importance", "partial dependence"],
  Classification: ["classification", "xgboost", "bart"],
  MLOps: ["cloudwatch", "cloud run", "databricks", "azure ml"],
  "Prompt Engineering": ["llm-as", "gemini", "llama"],
};

const skillsWithWork = skills.flatMap(group => group.items).map(({ name }) => {
  const terms = aliases[name] ?? [name.toLowerCase()];
  const work = entries.filter(e => e.stack.some(x => terms.some(t => x.toLowerCase().includes(t))));
  return { name, work };
}).filter(skill => skill.work.length);

export function SkillExplorer() {
  const [value, setValue] = useState("Python");
  const selected = skillsWithWork.find(s => s.name === value);
  const job = entries.find(e => e.slug === value);
  const related = skillsWithWork.filter(s => job && s.work.includes(job));
  const nodes = selected
    ? selected.work.map(e => ({ id: e.slug, label: e.name, tint: tintBg[e.tint] }))
    : related.map(s => ({ id: s.name, label: s.name, tint: "bg-lav" }));
  const heading = useRef<HTMLHeadingElement>(null);
  const rows = Math.ceil(nodes.length / 2);
  const points = nodes.map((node, i) => {
    const left = i % 2 === 0;
    const count = left ? rows : nodes.length - rows;
    const y = (Math.floor(i / 2) + .5) / count * 100;
    const inset = Math.abs(y - 50) * .23 + 18;
    return { ...node, x: left ? inset : 100 - inset, y };
  });

  function focus(next: string) {
    setValue(next);
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: "nearest" });
  }

  return (
    <>
      <section className="skill-map" aria-label="Skill connections">
        <div className="map-bar">
          <h2 className="text-xl sm:text-2xl" tabIndex={-1} ref={heading} aria-live="polite">
            {selected ? "Where I used it" : "Skills behind the work"}
          </h2>
          <label className="relative inline-flex items-center">
            <select aria-label="Explore a skill or project" value={value} onChange={event => setValue(event.target.value)}>
              <optgroup label="Skills">
                {skillsWithWork.map(s => <option key={s.name}>{s.name}</option>)}
              </optgroup>
              <optgroup label="Work">
                {entries.map(e => <option key={e.slug} value={e.slug}>{e.name}</option>)}
              </optgroup>
            </select>
            <ChevronDown size={16} className="pointer-events-none absolute right-3" />
          </label>
        </div>
        <div key={value} className="constellation" style={{ minHeight: `${Math.max(3, rows) * 83}px` }}>
          <svg className="orbits" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" aria-hidden>
            {points.map(({ id, x, y }) => (
              <path key={id} pathLength="1" vectorEffect="non-scaling-stroke"
                d={`M50 50 C${x < 50 ? 35 : 65} 50,50 ${y},${x} ${y}`} />
            ))}
          </svg>
          <div className="map-center">
            <strong>{selected?.name ?? job?.name}</strong>
            {job ? <RouteLink href={`/work/${job.slug}/`}>Full story <ArrowUpRight size={15} /></RouteLink>
              : <span>{nodes.length} {nodes.length === 1 ? "connection" : "connections"}</span>}
          </div>
          {points.map(({ id, label, tint, x, y }) => (
            <div key={id} className={`map-point ${tint}`} style={{ left: `${x}%`, top: `${y}%` }}>
              <button type="button" onClick={() => focus(id)} aria-label={`Explore connections for ${label}`}>{label}</button>
              {selected && <RouteLink href={`/work/${id}/`} aria-label={`Read ${label}`}><ArrowUpRight size={16} /></RouteLink>}
            </div>
          ))}
          {!nodes.length && <p className="map-stack">{job?.stack.join(" / ")}</p>}
        </div>
      </section>
      <div className="skill-index">
        {skills.map(group => (
          <section key={group.group}>
            <h3 className="kicker">{group.group}</h3>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
              {group.items.map(({ name }) => skillsWithWork.some(s => s.name === name)
                ? <button type="button" key={name} onClick={() => focus(name)} aria-pressed={value === name}
                    data-related={related.some(s => s.name === name)}>{name}</button>
                : <span key={name}>{name}</span>)}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
