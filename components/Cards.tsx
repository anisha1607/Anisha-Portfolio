import { RouteLink as Link } from "./RouteLink";
import { ArrowUpRight } from "lucide-react";
import { tintBg, type Entry } from "@/content/work";
import { ProjectPreview } from "./ProjectPreview";
import { Stat } from "./Stat";

export function ProjectCard({ entry }: { entry: Entry }) {
  const href = `/work/${entry.slug}/`;
  const featured = entry.slug === "scriptsim";
  return (
    <article className={`flex w-full flex-col rounded-tile border border-line bg-card shadow-soft ${featured ? "md:grid md:grid-cols-[.85fr_1.15fr] md:grid-rows-[1fr_auto]" : ""}`}>
      <div className={`flex flex-col px-5 pb-4 pt-5 lg:px-7 lg:pt-6 ${featured ? "md:justify-center" : ""}`}>
        <Link href={href} className="group flex items-center justify-between gap-3 hover:text-acc">
          <h2 className={`text-[27px] leading-tight tracking-tight ${featured ? "md:text-5xl" : "lg:text-[31px]"}`}>{entry.name}</h2>
          <ArrowUpRight size={21} className="shrink-0 transition group-hover:-translate-y-1 group-hover:translate-x-1" />
        </Link>
        <p className="mt-2 text-[15px] leading-relaxed text-mut">{entry.focus}</p>
        {featured && (
          <div className="mt-5 hidden md:block">
            <p className="max-w-sm text-[15px] leading-relaxed">{entry.eli.answer}</p>
            <div className="mt-8 flex gap-5">
              {entry.metrics.slice(0, 2).map(metric => <Stat key={metric.value} metric={metric} compact />)}
            </div>
          </div>
        )}
      </div>
      <div style={{ viewTransitionName: `work-${entry.slug}` }} className={`mx-2.5 grid grow rounded-[20px] ${tintBg[entry.tint]} ${featured ? "md:col-start-2 md:row-span-2 md:my-2.5" : ""}`}>
        <ProjectPreview entry={entry} />
      </div>
      <div className="flex items-center justify-between gap-3 px-5 py-4 lg:px-7">
        <p className="text-xs leading-relaxed text-mut">{entry.period} &middot; {entry.team ?? "Solo project"}</p>
        <Link href={href} className="shrink-0 text-sm font-bold text-acc hover:underline">Full story &rarr;</Link>
      </div>
    </article>
  );
}
