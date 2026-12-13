import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { tintBg, type Entry } from "@/content/work";
import { ProjectPreview } from "./ProjectPreview";

export function ProjectCard({ entry }: { entry: Entry }) {
  const href = `/work/${entry.slug}/`;
  return (
    <article className="flex w-full flex-col rounded-tile border border-line bg-card shadow-soft">
      <div className="flex flex-1 flex-col px-5 pb-4 pt-5 lg:px-7 lg:pt-6">
        <Link href={href} className="group flex items-center justify-between gap-3 hover:text-acc">
          <h2 className="text-[27px] leading-tight tracking-tight lg:text-[31px]">{entry.name}</h2>
          <ArrowUpRight size={21} className="shrink-0 transition group-hover:-translate-y-1 group-hover:translate-x-1" />
        </Link>
        <p className="mt-2 text-[15px] leading-relaxed text-mut">{entry.focus}</p>
      </div>
      <div className={`mx-2.5 rounded-[20px] ${tintBg[entry.tint]}`}>
        <ProjectPreview entry={entry} />
      </div>
      <div className="flex items-center justify-between gap-3 px-5 py-4 lg:px-7">
        <p className="text-xs leading-relaxed text-mut">{entry.period} &middot; {entry.team ?? "Solo project"}</p>
        <Link href={href} className="shrink-0 text-sm font-bold text-acc hover:underline">Full story &rarr;</Link>
      </div>
    </article>
  );
}
