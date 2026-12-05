import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { ProjectGrid } from "@/components/ProjectGrid";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Projects",
  description: "Projects by Anisha Gupta: RAG, multi-agent systems, LLM evaluation and applied ML.",
};

export default function ProjectsPage() {
  return (
    <section className="wrap pt-14 sm:pt-20">
      <p className="kicker">Projects</p>
      <h1 className="mt-3 text-5xl leading-[1.05] sm:text-6xl">
        Things I <span className="grad-text italic">built.</span>
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-mut">
        Each card is the one-minute version. Open one for the story: the problem, how it works, and the plot twists.
      </p>
      <div className="mt-9">
        <ProjectGrid />
      </div>
      <a href={site.github} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-1.5 font-semibold text-acc">
        Earlier coursework and experiments are on GitHub <ArrowUpRight className="h-4 w-4" />
      </a>
    </section>
  );
}
