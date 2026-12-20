"use client";

import { RouteLink as Link } from "./RouteLink";
import { useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { site } from "@/content/site";
import { bySlug } from "@/content/work";
import { Stat } from "./Stat";
import { WorkIllustration } from "./WorkIllustration";
import { useSwipe } from "./useSwipe";

const research = bySlug("cuimc-research")!;
const amazon = bySlug("amazon")!;
const shell = bySlug("shell")!;

const views = [
  {
    work: research, title: "Columbia research", metric: research.metrics[1],
    label: "ER visits linked to vitamins alone, found by our team using AI.",
    tint: "lav",
  },
  {
    work: amazon, title: "Amazon", metric: amazon.metrics[1],
    label: "of AI replies went unrated. I built a system to check them all.",
    tint: "peach",
  },
  {
    work: shell, title: "Shell", metric: shell.metrics[0],
    label: "less manual review after I automated safety report checks.",
    tint: "mint",
  },
];

export function WorkPortrait() {
  const [index, setIndex] = useState(0);
  const view = views[index];
  const step = (delta: number) => setIndex(i => (i + delta + views.length) % views.length);
  const swipe = useSwipe(step);
  return (
    <section className="portrait rise" data-tint={view.tint} aria-label="Work highlights" onKeyDown={event => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        step(event.key === "ArrowLeft" ? -1 : 1);
      }
    }}>
      <button type="button" className="portrait-stage" onClick={() => step(1)} {...swipe} aria-label="Anisha's portrait: show next work highlight">
        <span className="portrait-frame">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={site.portrait} alt="Portrait of Anisha Gupta" width={460} height={460} />
        </span>
        <WorkIllustration key={view.work.slug} slug={view.work.slug} />
      </button>
      <div className="portrait-controls">
        <button type="button" aria-label="Previous highlight" onClick={() => step(-1)}><ChevronLeft size={18} /></button>
        <div className="portrait-result" aria-live="polite" aria-atomic="true">
          <Link href={`/work/${view.work.slug}/`} className="inline-flex items-center gap-1 text-sm font-bold text-acc hover:underline">
            {view.title} <ArrowUpRight size={15} />
          </Link>
          <Stat key={index} inline metric={{ ...view.metric, label: view.label }} />
        </div>
        <button type="button" aria-label="Next highlight" onClick={() => step(1)}><ChevronRight size={18} /></button>
      </div>
    </section>
  );
}
