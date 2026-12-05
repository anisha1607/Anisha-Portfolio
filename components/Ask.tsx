"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, ChevronDown, Search } from "lucide-react";
import { corpus, expand, search, tokenize } from "@/lib/ask";
import { site } from "@/content/site";

export const suggestions = [
  "What did she build at Amazon?",
  "Has she worked with RAG?",
  "How does she evaluate LLMs?",
  "What is her research about?",
  "Which cloud platforms has she used?",
  "When does she graduate?",
];

function Highlight({ text, matched }: { text: string; matched: Set<string> }) {
  return (
    <>
      {text.split(/(\s+)/).map((w, i) =>
        tokenize(w).some((t) => matched.has(t)) ? (
          <mark key={i} className="rounded bg-butter px-0.5 text-ink">
            {w}
          </mark>
        ) : (
          w
        ),
      )}
    </>
  );
}

export function Ask() {
  const [input, setInput] = useState("");
  const [query, setQuery] = useState("");
  const [showProcess, setShowProcess] = useState(false);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("q");
    if (q) {
      setInput(q);
      setQuery(q);
    }
  }, []);

  const hits = useMemo(() => (query ? search(query, 5) : []), [query]);
  const terms = useMemo(() => expand(query), [query]);
  const top = hits[0]?.score ?? 0;
  const confident = top >= 2.2;

  const ask = (q: string) => {
    setInput(q);
    setQuery(q.trim());
    setShowProcess(false);
  };

  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask(input);
        }}
        className="flex items-center gap-2 rounded-full bg-card p-2 pl-5 shadow-lift"
      >
        <Search className="h-5 w-5 shrink-0 text-acc" aria-hidden />
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask anything about my work"
          aria-label="Ask a question about Anisha's work"
          className="min-w-0 flex-1 bg-transparent py-2 text-base outline-none placeholder:text-mut"
        />
        <button type="submit" className="btn btn-primary !shadow-none">
          Ask
        </button>
      </form>

      <div className="mt-4 flex flex-wrap gap-2">
        {suggestions.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => ask(s)}
            className="rounded-full bg-lav px-3.5 py-1.5 text-sm font-medium text-acc transition hover:-translate-y-0.5"
          >
            {s}
          </button>
        ))}
      </div>

      {query && (
        <div key={query} className="rise mt-7" aria-live="polite">
          {hits.length === 0 || !confident ? (
            <div className="tile bg-peach">
              <p className="font-display text-2xl">I can&apos;t find that on this site.</p>
              <p className="mt-2 text-mut">
                This only quotes what is written here, so it will not guess. The best way to find out is to ask me:{" "}
                <a className="font-semibold text-acc underline" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </p>
            </div>
          ) : (
            <ol className="space-y-3">
              {hits.map((h, i) => (
                <li key={h.doc.text} className={`tile !p-5 ${i === 0 ? "bg-mint" : "bg-card shadow-soft"}`}>
                  <p className={i === 0 ? "text-lg leading-relaxed" : "leading-relaxed"}>
                    <Highlight text={h.doc.text} matched={new Set(h.matched)} />
                  </p>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-sm">
                    <Link href={h.doc.href} className="group inline-flex items-center gap-1 font-semibold text-acc">
                      From: {h.doc.from} <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                    </Link>
                    <span className="flex items-center gap-2 font-mono text-xs text-mut" title="BM25 relevance score">
                      <span className="block h-1.5 w-20 overflow-hidden rounded-full bg-lav">
                        <span className="block h-full rounded-full bg-acc" style={{ width: `${(h.score / top) * 100}%` }} />
                      </span>
                      {h.score.toFixed(1)}
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          )}

          <button
            type="button"
            onClick={() => setShowProcess((s) => !s)}
            aria-expanded={showProcess}
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-acc"
          >
            How this was found <ChevronDown className={`h-4 w-4 transition ${showProcess ? "rotate-180" : ""}`} />
          </button>
          {showProcess && (
            <div className="rise tile mt-3 bg-lav/60 font-mono text-[13px] leading-relaxed">
              <p>
                <span className="text-acc">1. read</span> &nbsp;kept {terms.filter((t) => t.weight === 1).length} search terms:{" "}
                {terms.filter((t) => t.weight === 1).map((t) => t.term).join(", ") || "none"}
              </p>
              <p className="mt-2">
                <span className="text-acc">2. expand</span> &nbsp;added related terms at half weight:{" "}
                {terms.filter((t) => t.weight < 1).map((t) => t.term).join(", ") || "none"}
              </p>
              <p className="mt-2">
                <span className="text-acc">3. search</span> &nbsp;scored {corpus.length} passages from this site with BM25, {hits.length} shown
              </p>
              <p className="mt-2">
                <span className="text-acc">4. answer</span> &nbsp;
                {confident ? "quoted the best passages, each with its source" : `best score ${top.toFixed(1)} is under the 2.2 cutoff, so no answer was given`}
              </p>
              <p className="mt-3 font-sans text-sm text-mut">
                No language model and no network call. Everything ran in your browser, which is why it can never make something up.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
