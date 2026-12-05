import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { tintBg, type Entry } from "@/content/work";
import { Mark } from "./Mark";

function Did({ items, small = false }: { items: string[]; small?: boolean }) {
  return (
    <ul className={`space-y-2 ${small ? "text-[14.5px]" : "text-base"}`}>
      {items.map((d) => (
        <li key={d} className="flex gap-2.5 leading-snug">
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-acc" aria-hidden />
          <span>{d}</span>
        </li>
      ))}
    </ul>
  );
}

/** Wide row for a job or research role: where and when on the left, what she did on the right. */
export function JobCard({ entry }: { entry: Entry }) {
  return (
    <Link
      href={`/work/${entry.slug}/`}
      className="group grid overflow-hidden rounded-tile bg-card shadow-soft transition duration-300 hover:-translate-y-1 hover:-rotate-[0.4deg] hover:shadow-lift md:grid-cols-[270px_1fr]"
    >
      <div className={`flex flex-col justify-between gap-4 p-6 sm:p-7 ${tintBg[entry.tint]}`}>
        <div>
          <Mark entry={entry} className="mb-3" />
          <h3 className="text-[32px] leading-[1.05]">{entry.name}</h3>
          <p className="mt-2 font-semibold">{entry.role}</p>
        </div>
        <p className="text-sm text-mut">
          {entry.period}
          {entry.place && (
            <>
              <br />
              {entry.place}
            </>
          )}
        </p>
      </div>
      <div className="p-6 sm:p-7">
        <p className="kicker mb-3">What I did</p>
        <Did items={entry.did} />
        <div className="mt-5 flex flex-wrap items-center gap-2">
          {entry.metrics.slice(0, 3).map((m) => (
            <span key={m.label} className="rounded-full bg-lav px-3 py-1.5 text-[13px]">
              <b className="font-bold">{m.value}</b> <span className="text-mut">{m.label}</span>
            </span>
          ))}
          <span className="ml-auto inline-flex items-center gap-1 text-sm font-semibold text-acc">
            Read the story <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </Link>
  );
}

/** Project card: name, what it is in one sentence, how it works, and the tools. */
export function ProjectCard({ entry }: { entry: Entry }) {
  return (
    <Link
      href={`/work/${entry.slug}/`}
      className={`tile group flex w-full flex-col transition duration-300 hover:-translate-y-1 hover:rotate-[0.6deg] hover:shadow-lift ${tintBg[entry.tint]}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="text-xs font-semibold text-mut">{entry.period}</span>
          <h3 className="mt-1 text-[28px] leading-tight">{entry.name}</h3>
        </div>
        <Mark entry={entry} />
      </div>
      <p className="mt-2 text-[15px] leading-relaxed">{entry.what}</p>
      <div className="mt-4 rounded-2xl bg-card/70 p-4">
        <Did items={entry.did} small />
      </div>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {entry.stack.slice(0, 4).map((s) => (
          <span key={s} className="chip !text-xs">
            {s}
          </span>
        ))}
      </div>
      <div className="mt-auto flex items-center justify-between gap-3 pt-5 text-sm">
        <span className="text-[13px] leading-snug text-mut">{entry.team ?? "Solo project"}</span>
        <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-semibold text-acc">
          Read the story <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
