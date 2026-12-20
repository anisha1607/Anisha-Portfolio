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
    <section className="wrap pt-7 sm:pt-10">
      <p className="kicker">Projects</p>
      <h1 style={{ viewTransitionName: "section-projects" }} className="mt-3 text-4xl leading-[1.05] sm:text-6xl">
        Selected <span className="grad-text italic">projects.</span>
      </h1>
      <div className="mt-7">
        <ProjectGrid />
      </div>
      <a href={site.github} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-1.5 font-semibold text-acc">
        Earlier coursework and experiments are on GitHub <ArrowUpRight className="h-4 w-4" />
      </a>
    </section>
  );
}
