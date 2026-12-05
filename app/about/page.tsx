import type { Metadata } from "next";
import Link from "next/link";
import { FileText, GraduationCap, Trophy } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SkillExplorer } from "@/components/SkillExplorer";
import { achievements, education, site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: "About Anisha Gupta: education, experience, skills and achievements.",
};

export default function AboutPage() {
  return (
    <div className="wrap pt-14 sm:pt-20">
      <section className="grid items-start gap-8 lg:grid-cols-[1fr_1.5fr] lg:gap-14">
        <div className="relative mx-auto w-full max-w-[340px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={site.photo} alt="Portrait of Anisha Gupta" width={460} height={460} className="block w-full rounded-tile border-[10px] border-card shadow-lift" />
        </div>
        <div>
          <p className="kicker">About</p>
          <h1 className="mt-3 text-5xl leading-[1.05] sm:text-6xl">
            Hi, I&apos;m <span className="grad-text italic">Anisha.</span>
          </h1>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-mut">
            <p>
              I&apos;m a data scientist, and the thread through my work is simple: if a model is making decisions, someone
              should be measuring it. Most of what I build is the layer that does the measuring.
            </p>
            <p>
              At Amazon I built the evaluation system for a production analytics agent, turned it into a framework
              other agents can reuse, and added a memory layer so users stop repeating themselves. Before that I spent two years at Shell taking generative AI from proof of concept to
              production, and I started out contributing to SuperAGI, an open-source agent framework.
            </p>
            <p>
              I&apos;m finishing my MS in Data Science at Columbia in December 2026, where I also do NLP research with
              Columbia University Irving Medical Center. I&apos;m looking for Data Scientist, ML Engineer or AI Engineer
              roles in the US.
            </p>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <a className="btn btn-primary" href={site.resume} target="_blank" rel="noreferrer">
              <FileText className="h-4 w-4" /> View résumé
            </a>
            <Link className="btn" href="/experience/">
              See my experience
            </Link>
          </div>
        </div>
      </section>

      <Reveal>
      <section className="pt-16" aria-labelledby="edu">
        <h2 id="edu" className="text-4xl sm:text-[46px]">Education</h2>
        <div className="mt-7 grid gap-4 md:grid-cols-2">
          {education.map((e, i) => (
            <div key={e.school} className={`tile ${i === 0 ? "bg-sky" : "bg-peach"}`}>
              <div className="flex items-start justify-between gap-3">
                <GraduationCap className="h-7 w-7 text-acc" aria-hidden />
                <span className="rounded-full bg-card px-3 py-1 font-mono text-xs font-medium">GPA {e.gpa}</span>
              </div>
              <h3 className="mt-4 text-3xl">{e.school}</h3>
              <p className="mt-1.5 font-medium">{e.degree}</p>
              <p className="text-sm text-mut">
                {e.period} · {e.place}
              </p>
              <p className="kicker mt-5">Relevant coursework</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {e.coursework.map((c) => (
                  <span key={c} className="chip">
                    {c}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      </Reveal>

      <Reveal>
      <section className="pt-16" aria-labelledby="skills">
        <h2 id="skills" className="text-4xl sm:text-[46px]">Skills</h2>
        <div className="mt-6">
          <SkillExplorer />
        </div>
      </section>
      </Reveal>

      <Reveal>
      <section className="pt-16" aria-labelledby="awards">
        <h2 id="awards" className="text-4xl sm:text-[46px]">Achievements</h2>
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {achievements.map((a, i) => (
            <div
              key={a.title}
              className={`tile group transition duration-300 hover:-translate-y-1 hover:shadow-lift ${
                a.detail ? "bg-lav md:col-span-3" : i % 2 ? "bg-butter" : "bg-peach"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-card text-acc shadow-soft transition duration-500 group-hover:-rotate-12 group-hover:scale-110">
                  <Trophy className="h-5 w-5" aria-hidden />
                </span>
                <span className="rounded-full bg-ink px-3 py-1 text-xs font-bold uppercase tracking-wide text-bg">{a.badge}</span>
              </div>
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
            </div>
          ))}
        </div>
      </section>
      </Reveal>
    </div>
  );
}
