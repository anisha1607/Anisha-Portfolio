import { asset } from "@/content/site";
import type { Entry } from "@/content/work";

/** The company logo for jobs, or the emoji sticker for everything else. Logos sit on white in both themes. */
export function Mark({ entry, big = false, className = "" }: { entry: Entry; big?: boolean; className?: string }) {
  const box = big ? "h-20 sm:h-24" : "h-14";
  if (!entry.logo)
    return (
      <span
        aria-hidden
        className={`sticker grid shrink-0 place-items-center bg-card shadow-soft ${box} ${
          big ? "w-20 rounded-3xl text-[42px] sm:w-24 sm:text-[52px]" : "w-14 rounded-2xl text-3xl"
        } ${className}`}
      >
        {entry.emoji}
      </span>
    );
  return (
    <span className={`sticker inline-grid shrink-0 place-items-center bg-white shadow-soft ${box} ${big ? "rounded-3xl px-5" : "rounded-2xl px-3.5"} ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset(entry.logo)} alt={`${entry.name} logo`} className={`w-auto object-contain ${big ? "h-12 max-w-[150px] sm:h-14" : "h-8 max-w-[110px]"}`} />
    </span>
  );
}
