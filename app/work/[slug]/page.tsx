import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Mark } from "@/components/Mark";
import { RouteLink as Link } from "@/components/RouteLink";
import { StoryScene } from "@/components/StoryScene";
import { asset } from "@/content/site";
import { Story } from "@/components/Story";
import { Explain } from "@/components/StoryParts";
import { bySlug, entries, tintBg, type Entry } from "@/content/work";
import "./story.css";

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

      <header className={`story-cover mt-5 rounded-tile ${tintBg[e.tint]}`}>
        <div className="story-intro">
          <p className="kicker">{isProject ? "Project" : e.kind === "research" ? "Research" : "Experience"}</p>
          <h1>{e.name}</h1>
          {e.role && <p className="mt-2 text-lg font-semibold">{e.role}</p>}
          <p className="mt-3 text-sm font-semibold text-mut">
            {e.period} &middot; {isProject ? e.team ?? "Solo project" : e.place}
          </p>
          <Explain entry={e} />
        </div>
        {isProject ? <StoryScene slug={e.slug} /> : (
          <div className="story-photo" style={{ viewTransitionName: `work-${e.slug}` }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(`/experience/${e.slug}.webp`)} alt="" />
            <Mark entry={e} className="absolute bottom-4 left-4" />
          </div>
        )}
      </header>

      <Story entry={e} next={{ href: `/work/${next.slug}/`, label: heading(next) }} />
    </article>
  );
}
