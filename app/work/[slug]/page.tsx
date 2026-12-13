import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Mark } from "@/components/Mark";
import { Story } from "@/components/Story";
import { Explain } from "@/components/StoryParts";
import { bySlug, entries, tintBg, type Entry } from "@/content/work";

export const dynamicParams = false;

export function generateStaticParams() {
  return entries.map((e) => ({ slug: e.slug }));
}

const heading = (e: Entry) => (e.kind === "project" ? e.name : `${e.role}, ${e.name}`);

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const e = bySlug(params.slug);
  return e ? { title: heading(e), description: e.what } : {};
}

export default function EntryPage({ params }: { params: { slug: string } }) {
  const e = bySlug(params.slug);
  if (!e) notFound();
  const isProject = e.kind === "project";
  const group = entries.filter((x) => (x.kind === "project") === isProject);
  const next = group[(group.indexOf(e) + 1) % group.length];

  return (
    <article className="wrap pt-5 sm:pt-8">
      <Link href={isProject ? "/projects/" : `/experience/#${e.slug}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-acc">
        <ArrowLeft className="h-4 w-4" /> {isProject ? "All projects" : "All experience"}
      </Link>

      <header className={`tile relative mt-5 sm:p-8 ${tintBg[e.tint]}`}>
        <Mark entry={e} big className="absolute right-5 top-3 sm:right-8 sm:top-8" />
        <p className="kicker">{isProject ? "Project" : e.kind === "research" ? "Research" : "Experience"}</p>
        <h1 className="mt-6 text-3xl leading-[1.12] tracking-tight sm:mt-3 sm:pr-40 sm:text-[44px]">{heading(e)}</h1>
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="chip">{e.period}</span>
          {e.place && <span className="chip">{e.place}</span>}
          {isProject && <span className="chip">{e.team ?? "Solo project"}</span>}
        </div>
        <Explain entry={e} />
      </header>

      <Story entry={e} next={{ href: `/work/${next.slug}/`, label: heading(next) }} />
    </article>
  );
}
