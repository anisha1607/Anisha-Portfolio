"use client";

import { RouteLink as Link } from "./RouteLink";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, ChevronDown, Search } from "lucide-react";
import { corpus, expand, search, tokenize, type Hit } from "@/lib/ask";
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

function RetrievalArt({ query, hits }: { query: string; hits: Hit[] }) {
  const [picked, setPicked] = useState(0);
  const current = hits[picked];
  return (
    <aside className="search-art" aria-label="Search illustration and matched sources">
      <svg className="source-stack" viewBox="0 0 340 195" aria-hidden stroke="#413657" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none">
        {[-1, 1, 0].map(i => (
          <g key={i} transform={`translate(${i * 72},${i ? 18 : 0}) rotate(${i * 12} 170 96)`}>
            <rect x="112" y="14" width="116" height="138" rx="10" fill={i === 0 ? "#fffdf6" : i === 1 ? "#b3ebd6" : "#ffc8a8"} />
            <path d="M130 34h50M130 42h34" strokeWidth="4" />
            {[0,1,2,3,4,5].map(n => (
              <g key={n}>
                {i === 0 && (current || !query) && (n === 2 || n === 4) &&
                  <rect x="127" y={54 + 14*n} width={n === 2 ? 81 : 54} height="10" fill="#ffca89" stroke="none" className="found-line" />}
                <path d={`M130 ${59 + 14*n}h${n % 2 ? 58 : 77}`} opacity=".6" />
              </g>
            ))}
            {i === 0 && <path d="M113 48h114" className="read-line" stroke="#8e63cf" strokeWidth="4" />}
          </g>
        ))}
        <g className="glass">
          <path d="m237 131 34 32q8 9-3 15-5 3-11-2l-32-35Z" fill="#987bd6" />
          <circle cx="208" cy="112" r="38" fill="#c4acfe" />
          <circle cx="208" cy="112" r="31" fill="#eefaff" />
          <path d="M185 109q3-17 18-20" stroke="white" strokeWidth="4" />
          {current ? <path d="m193 113 10 10 20-22" stroke="#33866c" strokeWidth="5" />
            : query ? <path d="M198 102l20 20m-20 0 20-20" strokeWidth="4" />
            : <path d="M190 109h35m-35 9h24" strokeWidth="4" stroke="#997bd2" />}
        </g>
      </svg>
      <div>
        <p className="kicker">{corpus.length} indexed passages</p>
        {!query ? (
          <p className="mt-2 text-sm leading-relaxed">I built this search to run in your browser. It looks for keywords and related terms, then ranks the passages with BM25.</p>
        ) : current ? <>
          <h2 className="mt-2 text-xl">What matched?</h2>
          <div role="group" className="ranking" aria-label="Inspect ranked passages">
            {hits.map(({ score, doc }, i) => (
              <button type="button" key={i} aria-pressed={picked === i} onClick={() => setPicked(i)}
                aria-label={`Passage ${i + 1}: ${doc.from}, score ${score.toFixed(1)}`}>
                <span className="truncate">{i + 1}. {doc.from.split(",")[0]}</span>
                <span className="rank-track"><span style={{ width: `${100 * score / hits[0].score}%` }} /></span>
                <span className="font-mono text-xs">{score.toFixed(1)}</span>
              </button>
            ))}
          </div>
          <div className="mt-3 text-sm" aria-live="polite">
            <p>Matched terms: <strong>{current.matched.join(", ")}</strong></p>
            <a href={`#passage-${picked + 1}`} className="mt-2 inline-flex items-center gap-1 font-semibold text-acc">
              Read passage {picked + 1} <ArrowRight size={14} />
            </a>
          </div>
        </> : <p className="mt-2 text-sm">No passage cleared the relevance threshold. Try a company, tool or project name.</p>}
      </div>
    </aside>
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
    <div className="ask-grid">
      <div className="ask-controls">
      <p className="mb-6 max-w-2xl text-lg leading-relaxed text-mut">
        Search my work in my own words. You&apos;ll get passages from this portfolio, with a link back to each source.
      </p>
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
      </div>

      <RetrievalArt key={`diagram-${query}`} query={query} hits={confident ? hits : []} />

      {query && (
        <div key={query} className="rise search-results" aria-live="polite">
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
                <li id={`passage-${i + 1}`} key={i} className={`tile scroll-mt-28 !p-5 ${i === 0 ? "bg-mint" : "bg-card shadow-soft"}`}>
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
                <span className="text-acc">3. search</span> &nbsp;scored {corpus.length} passages from this site with BM25, {confident ? hits.length : 0} shown
              </p>
              <p className="mt-2">
                <span className="text-acc">4. answer</span> &nbsp;
                {confident ? "quoted the best passages, each with its source" : `best score ${top.toFixed(1)} is under the 2.2 cutoff, so no answer was given`}
              </p>
              <p className="mt-3 font-sans text-sm text-mut">
                No language model is involved. Scores measure relevance, not accuracy. Each result links to the original work.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
