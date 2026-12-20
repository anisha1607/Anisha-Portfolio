import type { Metadata } from "next";
import { Trophy } from "lucide-react";
import { SkillExplorer } from "@/components/SkillExplorer";
import { AwardArt } from "@/components/AwardArt";
import { achievements } from "@/content/site";
import "./skills.css";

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
        <h2 id="awards-title" className="text-4xl sm:text-[46px]">Awards &amp; <em className="grad-text">recognition.</em></h2>
        <div className="awards">
          {achievements.map((a, i) => (
            <article
              key={a.title}
              className={a.detail ? "award-feature" : "award-item"}
            >
              <AwardArt index={i} />
              <div>
                <span className="kicker">{a.badge}</span>
                <h3 className={`mt-1 leading-tight ${a.detail ? "text-4xl" : "text-2xl"}`}>{a.title}</h3>
                <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-mut">{a.note}</p>
                {a.detail && (
                  <details className="mt-4">
                    <summary className="cursor-pointer text-sm font-bold text-acc">Inside the case</summary>
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed">
                      {a.detail.map(d => <li key={d}>{d}</li>)}
                    </ul>
                  </details>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
