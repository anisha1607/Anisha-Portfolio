"use client";

import { RouteLink as Link } from "./RouteLink";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, GitPullRequest } from "lucide-react";
import { asset } from "@/content/site";
import { tintBg, type Entry } from "@/content/work";
import { CopyEmail } from "./CopyEmail";
import { Pipeline } from "./Pipeline";
import { Stat } from "./Stat";
import { Details, Picker, Twists } from "./StoryParts";

type Chapter = { id: string; title: string; body: React.ReactNode };
type Next = { href: string; label: string };

const confettiColors = ["#C9B8FF", "#FFC2A6", "#A9EBCB", "#FFE48A", "#F9A8C9", "#A9D2FF"];

const Num = ({ n }: { n: number }) => (
  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-lav font-mono text-xs font-bold text-acc">{n}</span>
);

function Gist({ e }: { e: Entry }) {
  return (
    <div className="story-numbers">
      {e.slug === "amazon" && <FeedbackCoverage missing={parseFloat(e.metrics[1].value)} />}
      <div className="metric-list">
        {e.metrics.map((m) => <div key={m.label}><Stat metric={m} /></div>)}
      </div>
      {e.metrics.length === 1 && <p className="text-lg leading-relaxed">{e.eli.answer ?? e.focus}</p>}
    </div>
  );
}

/** At this scale a single dot represents the share of answers that got feedback. */
function FeedbackCoverage({ missing }: { missing: number }) {
  const [automatic, setAutomatic] = useState(false);
  const dots = 250;
  const rated = Math.round(dots * (1 - missing / 100));
  return (
    <div className="mb-6 grid items-center gap-5 rounded-2xl bg-card p-5 md:grid-cols-[1fr_40%]">
      <div>
        <h3 className="text-2xl">Which answers get checked?</h3>
        <div className="my-3 flex flex-wrap gap-2" role="group" aria-label="Compare coverage">
          {["User feedback", "Automated checks"].map((label, i) => (
            <button
              key={label}
              type="button"
              aria-pressed={automatic === Boolean(i)}
              onClick={() => setAutomatic(Boolean(i))}
              className={`rounded-full px-3 py-2 text-xs font-semibold ${automatic === Boolean(i) ? "bg-ink text-bg" : "bg-mint text-ink"}`}
            >
              {label}
            </button>
          ))}
        </div>
        <p className="text-sm leading-relaxed text-mut" aria-live="polite">
          {automatic
            ? "My pipeline checks every response, even when the user leaves no rating. A check does not guarantee a correct answer."
            : `Only about ${rated} in ${dots} messages received a rating. The rest gave us no direct signal about answer quality.`}
        </p>
      </div>
      <div className="grid grid-cols-[repeat(25,1fr)] gap-1" aria-hidden>
        {Array.from({ length: dots }, (_, i) => (
          <span
            key={i}
            className={`aspect-square rounded-full motion-safe:transition-colors ${i < rated ? "bg-orange-500" : automatic ? "bg-acc" : "bg-line"}`}
            style={{ transitionDelay: `${(i % 25) * 16}ms` }}
          />
        ))}
      </div>
    </div>
  );
}

function How({ e }: { e: Entry }) {
  return (
    <>
      {e.pipelineNote && <p className="mb-5 max-w-2xl text-lg text-mut">{e.pipelineNote}</p>}
      {e.pipeline && <Pipeline steps={e.pipeline} />}
      {e.bullets && e.pipeline && <Details items={e.bullets} label="Give me the longer version" />}
      {e.bullets && !e.pipeline && (
        <ol className="space-y-2">
          {e.bullets.map((b, n) => (
            <li key={b} className="flex gap-3 rounded-2xl bg-card p-5 text-lg leading-relaxed shadow-soft">
              <Num n={n + 1} />
              {b}
            </li>
          ))}
        </ol>
      )}
    </>
  );
}

function Proof({ e }: { e: Entry }) {
  return (
    <div className="space-y-4">
      {e.results && (
        <ol className="grid gap-3 md:grid-cols-2">
          {e.results.map((r) => {
            const [head, ...rest] = r.split(". ");
            return (
              <li key={r} className="rounded-2xl bg-card p-5 shadow-soft transition duration-300 hover:-translate-y-0.5 hover:shadow-lift">
                <p className="font-semibold">{head}.</p>
                <p className="mt-1.5 leading-relaxed text-mut">{rest.join(". ")}</p>
              </li>
            );
          })}
        </ol>
      )}
      {e.image && (
        <figure className="overflow-hidden rounded-2xl bg-card shadow-soft">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset(e.image.src)} alt={e.image.alt} loading="lazy" className="block w-full" />
          <figcaption className="p-4 text-sm text-mut">{e.image.caption}</figcaption>
        </figure>
      )}
      {e.prs && (
        <ul className="grid gap-2 sm:grid-cols-2">
          {e.prs.map((pr) => (
            <li key={pr.n}>
              <a
                href={`https://github.com/TransformerOptimus/SuperAGI/pull/${pr.n}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-2xl bg-card px-4 py-3 shadow-soft transition hover:-translate-y-0.5 hover:-rotate-1"
              >
                <GitPullRequest className="h-4 w-4 shrink-0 text-acc" aria-hidden />
                <span className="flex-1 font-medium">{pr.title}</span>
                <span className="font-mono text-xs text-mut">#{pr.n}</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function End({ e, next }: { e: Entry; next: Next }) {
  return (
    <div className="grid gap-4 md:grid-cols-[1.3fr_1fr]">
      <div className="rounded-2xl bg-card p-6 shadow-soft">
        <h3 className="text-2xl">The toolbox</h3>
        <div className="mt-4 flex flex-wrap gap-2">
          {e.stack.map((s, n) => (
            <span
              key={s}
              className="rise rounded-full bg-lav px-3 py-1.5 text-sm font-medium transition hover:-rotate-3 hover:scale-110"
              style={{ animationDelay: `${n * 50}ms` }}
            >
              {s}
            </span>
          ))}
        </div>
        {e.links && (
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-4">
            {e.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold text-acc">
                {l.label} <ArrowUpRight className="h-4 w-4" />
              </a>
            ))}
          </div>
        )}
      </div>
      <div className="rounded-2xl bg-ink p-6 text-bg">
        <p className="font-display text-2xl">Curious about the details?</p>
        <p className="mt-1 text-sm opacity-80">I&apos;d be happy to talk through the work.</p>
        <div className="mt-4 flex flex-col items-start gap-3">
          <CopyEmail className="btn !py-2 !text-sm" />
          <Link href={next.href} className="inline-flex items-center gap-1.5 text-sm font-semibold underline-offset-4 hover:underline">
            Or keep going: {next.label} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

function chapters(e: Entry, next: Next): Chapter[] {
  const list: Chapter[] = e.metrics.length ? [{ id: "gist", title: "Key numbers", body: <Gist e={e} /> }] : [];

  if (e.why)
    list.push({
      id: "why",
      title: "The problem",
      body: <p className="max-w-3xl font-display text-2xl leading-snug sm:text-[30px]">{e.why}</p>,
    });
  if (e.parts) list.push({ id: "parts", title: "My role", body: <Picker items={e.parts} /> });
  if (e.pipeline || e.bullets)
    list.push({ id: "how", title: e.pipeline ? "How it works" : "What I built", body: <How e={e} /> });
  if (e.results || e.image || e.prs)
    list.push({ id: "proof", title: e.prs ? "Contributions" : "Results", body: <Proof e={e} /> });
  if (e.decisions || e.hard)
    list.push({
      id: "twists",
      title: "Trade-offs",
      body: (
        <>
          {e.decisions && <Twists items={e.decisions} />}
          {e.hard && (
            <>
              <h3 className="mb-3 mt-8 text-2xl">What proved difficult</h3>
              <Twists items={e.hard.map((h) => ({ choice: h.title, why: h.body }))} />
            </>
          )}
        </>
      ),
    });
  list.push({ id: "end", title: "Explore further", body: <End e={e} next={next} /> });
  return list;
}

/** A job or project told as a short deck of chapters, one screen at a time. */
export function Story({ entry, next }: { entry: Entry; next: Next }) {
  const list = chapters(entry, next);
  const last = list.length - 1;
  const [i, setI] = useState(0);
  const [party, setParty] = useState(false);
  const top = useRef<HTMLDivElement>(null);
  const tabs = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const row = tabs.current;
    const selected = row?.children[i] as HTMLElement | undefined;
    if (!row || !selected || row.scrollWidth <= row.clientWidth) return;
    row.scrollLeft = selected.offsetLeft - (row.clientWidth - selected.offsetWidth) / 2;
  }, [i]);

  const go = useCallback(
    (n: number) => {
      const to = Math.max(0, Math.min(last, n));
      setI(to);
      if (to === last) setParty(true);
      top.current?.scrollIntoView({ block: "start" });
    },
    [last],
  );

  // a link like /work/amazon/#twists opens on that chapter
  useEffect(() => {
    const at = list.findIndex((c) => c.id === window.location.hash.slice(1));
    if (at > 0) setI(at);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // arrow keys turn the page
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || (e.target as HTMLElement).closest("input, textarea, select")) return;
      if (e.key === "ArrowRight") go(i + 1);
      if (e.key === "ArrowLeft") go(i - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, i]);

  useEffect(() => {
    if (!party) return;
    const t = setTimeout(() => setParty(false), 4500);
    return () => clearTimeout(t);
  }, [party]);

  return (
    <div ref={top} className="mt-4 scroll-mt-28">
      {party &&
        Array.from({ length: 40 }, (_, n) => (
          <span
            key={n}
            className="confetti motion-reduce:hidden"
            style={
              {
                left: `${(n * 37) % 100}%`,
                background: confettiColors[n % confettiColors.length],
                "--dx": `${((n * 53) % 160) - 80}px`,
                "--rot": `${((n * 97) % 720) - 360}deg`,
                "--dur": `${2.2 + ((n * 13) % 20) / 10}s`,
                animationDelay: `${(n % 12) * 0.05}s`,
              } as React.CSSProperties
            }
          />
        ))}

      <div ref={tabs} className="story-tabs relative" role="tablist" aria-label="Chapters">
        {list.map((c, n) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={i === n}
            onClick={() => go(n)}
            className="flex shrink-0 items-center gap-2 py-3 text-sm font-semibold"
          >
            <span aria-hidden className="font-mono text-xs opacity-75">{String(n + 1).padStart(2, "0")}</span>
            {c.title}
          </button>
        ))}
      </div>
      <section key={list[i].id} role="tabpanel" aria-label={list[i].title} className={`rise story-chapter ${list[i].id === "gist" ? "" : tintBg[entry.tint]}`}>
        {list[i].id !== "gist" && <h2 className="mb-5 text-3xl sm:text-4xl">
          {list[i].id === "how" && entry.pipelineTitle || list[i].title}
        </h2>}
        {list[i].body}
      </section>

      <div className="mt-4 flex items-center justify-between gap-3">
        <button type="button" onClick={() => go(i - 1)} disabled={i === 0} className="btn disabled:invisible">
          <ArrowLeft className="h-4 w-4" /> Back
        </button>
        {i < last && (
          <button type="button" onClick={() => go(i + 1)} className="btn btn-primary group">
            <span className="hidden sm:inline">Next:</span> {list[i + 1].title}
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </button>
        )}
      </div>
    </div>
  );
}
