"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { asset } from "@/content/site";
import { bySlug } from "@/content/work";
import { Stat } from "./Stat";

const highlights = ["amazon", "shell", "contlo", "cuimc-research"].map(slug => bySlug(slug)!);

export function PortraitReel() {
  const [slug, setSlug] = useState("");
  const job = highlights.find(item => item.slug === slug);

  return (
    <section className="portrait-reel" aria-label="Work highlights" onKeyDown={event => {
      if (event.key === "Escape") setSlug("");
    }}>
      {highlights.map(item => (
        <button key={item.slug} type="button" className="work-shot" aria-controls="work-highlight"
          aria-expanded={slug === item.slug} onClick={() => setSlug(slug === item.slug ? "" : item.slug)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset(`/experience/${item.slug}.webp`)} alt="" />
          <span>{item.kind === "research" ? "Columbia" : item.name}</span>
        </button>
      ))}
      <div id="work-highlight" aria-live="polite">
        {job && (
          <div className="shot-detail rise bg-card shadow-lift" key={slug}>
            <Link href={`/work/${slug}/`} className="inline-flex items-center gap-1 text-sm font-bold text-acc hover:underline">
              {job.name} <ArrowUpRight size={15} />
            </Link>
            <Stat metric={{ ...job.metrics[0], label: job.focus }} inline />
            <button type="button" aria-label="Close highlight" className="absolute right-0 top-0 p-3" onClick={() => setSlug("")}>
              <X size={16} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
