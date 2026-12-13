"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft, ArrowRight, ArrowUpRight, BookOpenCheck, BrainCircuit, CalendarClock, ChartNoAxesCombined, ChartScatter,
  ClipboardCheck, DatabaseZap, FileSearch2, History, ImagePlus,
  ListFilter, MailPlus, MapPin, Network, Pill, Settings2, ShoppingCart, SlidersHorizontal, Store,
  type LucideIcon,
} from "lucide-react";
import { asset } from "@/content/site";
import { jobs, type Entry } from "@/content/work";
import { Mark } from "./Mark";
import { Stat } from "./Stat";

const workIcons: Record<string, LucideIcon[]> = {
  amazon: [ClipboardCheck, Settings2, BrainCircuit],
  shell: [DatabaseZap, ChartNoAxesCombined, Network],
  contlo: [CalendarClock, ImagePlus, MailPlus],
  jio: [ChartScatter, ListFilter, SlidersHorizontal],
  "schneider-electric": [Store, ShoppingCart, History],
  "cuimc-research": [FileSearch2, Pill, BookOpenCheck],
};

function WorkFeature({ job }: { job: Entry }) {
  return (
    <article aria-label={job.name} className="work-feature" style={{ backgroundColor: `rgb(var(--${job.tint}))` }}>
      <div className="feature-visual">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset(`/experience/${job.slug}.webp`)} alt="" className="feature-photo" />
        <div className="feature-result">
          <Stat metric={job.metrics[0]} overlay />
        </div>
      </div>
      <div className="feature-copy">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] font-semibold text-mut">
          <Mark entry={job} className="!h-10 !px-3 [&>img]:!h-6 [&>img]:!max-w-[92px]" />
          <span>{job.period}</span>
          <span className="inline-flex items-center gap-1"><MapPin size={14} />{job.place}</span>
        </div>
        <h2 className={job.name.length > 15 ? "long-name" : ""}>{job.name}</h2>
        <p className="mt-1.5 font-semibold text-acc lg:text-xl">{job.role}</p>
        <ul className="my-5 space-y-3 lg:my-6">
          {job.did.map((line, i) => {
            const Icon = workIcons[job.slug]?.[i] ?? ClipboardCheck;
            return (
              <li key={line} className="flex items-start gap-3 text-sm leading-relaxed lg:text-[15px]">
                <Icon size={18} strokeWidth={1.7} className="mt-0.5 shrink-0 text-acc" aria-hidden />
                {line}
              </li>
            );
          })}
        </ul>
        <Link href={`/work/${job.slug}/`} className="btn btn-primary !text-sm">
          {job.kind === "research" ? "Explore the research" : "Read the story"} <ArrowUpRight size={17} />
        </Link>
      </div>
    </article>
  );
}

export function ExperienceBoard() {
  const [index, setIndex] = useState(0);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const job = jobs[index];

  useEffect(() => {
    const restore = () => setIndex(Math.max(0, jobs.findIndex(j => `#${j.slug}` === location.hash)));
    restore();
    window.addEventListener("hashchange", restore);
    return () => window.removeEventListener("hashchange", restore);
  }, []);

  function select(next: number) {
    const i = (next + jobs.length) % jobs.length;
    setIndex(i);
    window.history.replaceState(null, "", `#${jobs[i].slug}`);
  }

  return (
    <div className="experience-view" onKeyDown={event => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        select(index + (event.key === "ArrowRight" ? 1 : -1));
      }
    }}>
      <header className="flex items-center justify-between gap-3">
        <h1 className="text-[30px] leading-[1.08] sm:text-[44px] lg:text-[56px]">
          Experience <span className="grad-text italic">&amp; research.</span>
        </h1>
        <div className="flex shrink-0 items-center gap-2">
          <button type="button" className="work-arrow" onClick={() => select(index - 1)} aria-label="Previous role"><ArrowLeft size={19} /></button>
          <button type="button" className="work-arrow" onClick={() => select(index + 1)} aria-label="Next role"><ArrowRight size={19} /></button>
        </div>
      </header>
      <div className="work-reel" role="group" aria-label="Choose an employer">
        {jobs.map((item, i) => (
          <button key={item.slug} type="button" aria-label={`${item.name}, ${item.period}`}
            aria-pressed={i === index} onClick={() => select(i)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="reel-photo" src={asset(`/experience/${item.slug}.webp`)} alt="" />
            <span>{item.kind === "research" ? "Columbia" : item.name}</span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {item.logo && <img className="reel-mark" src={asset(item.logo)} alt="" />}
          </button>
        ))}
      </div>
      <div className="work-stage"
        onTouchStart={({ touches }) => {
          touch.current = touches.length === 1 ? { x: touches[0].clientX, y: touches[0].clientY } : null;
        }}
        onTouchEnd={({ changedTouches }) => {
          if (!touch.current) return;
          const dx = changedTouches[0].clientX - touch.current.x;
          const dy = changedTouches[0].clientY - touch.current.y;
          touch.current = null;
          if (Math.abs(dx) > Math.max(50, Math.abs(dy) * 1.5)) select(index + (dx < 0 ? 1 : -1));
        }}>
        <span className="sr-only" aria-live="polite">{job.name}, {job.role}, {job.period}</span>
        <WorkFeature key={job.slug} job={job} />
      </div>
    </div>
  );
}
