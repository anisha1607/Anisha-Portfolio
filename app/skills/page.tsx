import type { Metadata } from "next";
import { Trophy } from "lucide-react";
import { SkillExplorer } from "@/components/SkillExplorer";
import { achievements } from "@/content/site";

export const metadata: Metadata = {
  title: "Skills & Awards",
  description: "Anisha Gupta's technical skills, projects and achievements.",
};

export default function SkillsPage() {
  return (
    <div className="wrap pt-7 sm:pt-10">
      <p className="kicker">Skills &amp; Awards</p>
      <div className="mb-7 mt-3 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-4xl leading-[1.05] sm:text-6xl">Skills in <span className="grad-text italic">practice.</span></h1>
        <a href="#awards" className="btn"><Trophy size={17} /> Achievements &darr;</a>
      </div>
      <SkillExplorer />
      <section className="scroll-mt-24 pt-12" id="awards" aria-labelledby="awards-title">
        <h2 id="awards-title" className="text-4xl sm:text-[46px]">Achievements</h2>
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {achievements.map((a, i) => (
            <article
              key={a.title}
              className={`tile ${a.detail ? "bg-lav md:col-span-3" : ["", "bg-butter", "bg-peach", "bg-mint"][i]}`}
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-card px-3 py-1.5 text-xs font-bold text-acc">
                <Trophy size={16} aria-hidden /> {a.badge}
              </span>
              <h3 className={`mt-4 leading-tight ${a.detail ? "text-4xl" : "text-2xl"}`}>{a.title}</h3>
              <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-mut">{a.note}</p>
              {a.detail && (
                <ol className="mt-5 grid gap-3 md:grid-cols-3">
                  {a.detail.map((d, n) => (
                    <li key={d} className="rounded-2xl bg-card p-4 text-[15px] leading-relaxed shadow-soft">
                      <span className="mb-1 block font-mono text-xs text-acc">{String(n + 1).padStart(2, "0")}</span>
                      {d}
                    </li>
                  ))}
                </ol>
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
