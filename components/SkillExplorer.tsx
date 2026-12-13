"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { skills } from "@/content/site";
import { entries, tintBg } from "@/content/work";

// extra stack terms that count as evidence for a skill
const alias: Record<string, string[]> = {
  R: [],
  Java: [],
  AWS: ["aws", "bedrock", "cloudwatch", "titan"],
  LLMs: ["llm", "gemini", "llama", "qwen", "flan", "generative ai"],
  NLP: ["nlp", "roberta", "bart", "vader"],
  RAG: ["rag", "reranker", "faiss", "bm25"],
  "Explainable AI": ["shap"],
  Classification: ["classification", "xgboost", "bart"],
  PyTorch: ["pytorch"],
  MLOps: ["cloudwatch", "cloud run", "databricks", "azure ml"],
  "Prompt Engineering": ["llm-as", "gemini", "llama"],
};

const demo = ["RAG", "AWS", "LLMs", "Explainable AI", "Python"];

type Hot = { skill: string } | { work: string } | null;

/** Skills on the left, work on the right. Pointing at either side lights up what it connects to. */
export function SkillExplorer() {
  const [hot, setHot] = useState<Hot>(null);
  const [touched, setTouched] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // skill name -> slugs of the work that used it
  const links = useMemo(() => {
    const map = new Map<string, Set<string>>();
    for (const s of skills.flatMap((g) => g.items)) {
      const terms = alias[s.name] ?? [s.name.toLowerCase()];
      const used = entries.filter((e) => e.stack.some((x) => terms.some((t) => x.toLowerCase().includes(t))));
      map.set(s.name, new Set(used.map((e) => e.slug)));
    }
    return map;
  }, []);

  // until someone interacts, walk through a few skills so the connections are visible
  useEffect(() => {
    const el = ref.current;
    if (touched || !el || window.matchMedia("(prefers-reduced-motion: reduce), (max-width: 1023px)").matches) return;
    let i = 0;
    let timer: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        clearInterval(timer);
        if (!entry.isIntersecting) return;
        setHot({ skill: demo[0] });
        timer = setInterval(() => setHot({ skill: demo[++i % demo.length] }), 2200);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearInterval(timer);
    };
  }, [touched]);

  const point = (h: Hot) => {
    setTouched(true);
    setHot(h);
  };

  const skillOn = (name: string) =>
    hot && ("skill" in hot ? hot.skill === name : links.get(name)?.has(hot.work));
  const workOn = (slug: string) => hot && ("work" in hot ? hot.work === slug : links.get(hot.skill)?.has(slug));
  const count = hot && "skill" in hot ? links.get(hot.skill)?.size ?? 0 : 0;

  return (
    <div ref={ref} className="grid gap-4 lg:grid-cols-[1.5fr_1fr]" onMouseLeave={() => touched && setHot(null)}>
      <div className="tile flex flex-col justify-center gap-7 bg-card shadow-soft">
        {skills.map((g) => (
          <div key={g.group}>
            <h3 className="font-sans text-xs font-bold uppercase tracking-[0.08em] text-acc">{g.group}</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {g.items.map((s) => {
                const linked = (links.get(s.name)?.size ?? 0) > 0;
                const on = skillOn(s.name);
                return (
                  <button
                    key={s.name}
                    type="button"
                    disabled={!linked}
                    onMouseEnter={() => point({ skill: s.name })}
                    onFocus={() => point({ skill: s.name })}
                    onClick={() => point({ skill: s.name })}
                    className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition duration-300 ${
                      on ? "scale-105 bg-ink text-bg shadow-soft" : hot ? "bg-lav/50 text-mut" : "bg-lav text-ink"
                    }`}
                  >
                    {s.name}
                  </button>
                );
              })}
            </div>
            {touched && hot && "skill" in hot && g.items.some((s) => s.name === hot.skill) && (
              <div className="mt-3 flex flex-wrap gap-2 lg:hidden" aria-live="polite">
                {entries.filter((e) => workOn(e.slug)).map((e) => (
                  <Link key={e.slug} href={`/work/${e.slug}/`} className="inline-flex items-center gap-1 rounded-lg bg-mint px-3 py-2 text-xs font-semibold text-mint-ink">
                    {e.name} <ArrowUpRight size={14} />
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="tile hidden bg-lav/60 lg:block">
        <p className="flex items-baseline justify-between gap-3 font-sans text-xs font-bold uppercase tracking-[0.08em] text-acc" aria-live="polite">
          <span>{hot && "skill" in hot ? hot.skill : "Used in"}</span>
          {hot && "skill" in hot && (
            <span key={hot.skill} className="rise normal-case tracking-normal text-mut">
              {count} {count === 1 ? "place" : "places"}
            </span>
          )}
        </p>
        <ul className="mt-3 space-y-0.5">
          {entries.map((e) => {
            const on = workOn(e.slug);
            return (
              <li key={e.slug}>
                <Link
                  href={`/work/${e.slug}/`}
                  onMouseEnter={() => point({ work: e.slug })}
                  onFocus={() => point({ work: e.slug })}
                  className={`group flex items-center gap-3 rounded-2xl px-3.5 py-2 text-sm font-semibold transition duration-300 ${
                    on ? "translate-x-1 bg-card shadow-soft" : hot ? "text-mut" : "bg-card/60"
                  }`}
                >
                  <span className={`h-3 w-3 shrink-0 rounded-full ring-2 ring-card ${tintBg[e.tint]}`} aria-hidden />
                  <span className="flex-1">{e.name}</span>
                  <ArrowUpRight className={`h-4 w-4 text-acc transition ${on ? "opacity-100" : "opacity-0"}`} aria-hidden />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
