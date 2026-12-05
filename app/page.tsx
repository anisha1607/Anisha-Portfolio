import Link from "next/link";
import { ArrowRight, FileText, Github, Linkedin } from "lucide-react";
import { AskBar } from "@/components/AskBar";
import { Bubbles } from "@/components/Bubbles";
import { Tilt } from "@/components/Tilt";
import { site } from "@/content/site";
import { jobs, projects } from "@/content/work";

const sections = [
  {
    href: "/experience/",
    title: "Experience",
    icon: "💼",
    tint: "bg-lav",
    note: `${jobs.slice(0, 3).map((j) => j.name).join(" · ")} and ${jobs.length - 3} more`,
  },
  {
    href: "/projects/",
    title: "Projects",
    icon: "🧪",
    tint: "bg-peach",
    note: `${projects.length} projects in RAG, multi-agent systems, GPU performance and applied ML`,
  },
  {
    href: "/about/",
    title: "About",
    icon: "👋",
    tint: "bg-mint",
    note: "Education, skills and awards",
  },
];

export default function Home() {
  return (
    <>
      <section className="wrap relative z-10 grid items-center gap-12 pt-6 sm:pt-8 lg:grid-cols-[1.3fr_1fr] lg:gap-14">
        <div className="rise">
          <span className="inline-flex items-center gap-2 rounded-full bg-mint px-4 py-2 text-[13px] font-semibold text-mint-ink">
            <span className="h-2 w-2 shrink-0 rounded-full bg-mint-ink" aria-hidden /> {site.openTo}
          </span>
          <h1 className="mt-6 text-[52px] leading-[1.02] tracking-[-0.02em] sm:text-6xl lg:text-[68px]">
            I make data and AI <span className="grad-text italic">tell the truth.</span>
          </h1>
          <p className="mt-4 max-w-[520px] text-lg leading-relaxed text-mut sm:text-[19px]">{site.intro}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a className="btn btn-primary" href={site.resume} target="_blank" rel="noreferrer">
              <FileText className="h-4 w-4" /> View résumé
            </a>
            <a className="btn" href={site.linkedin} target="_blank" rel="noreferrer">
              <Linkedin className="h-4 w-4" /> LinkedIn
            </a>
            <a className="btn" href={site.github} target="_blank" rel="noreferrer">
              <Github className="h-4 w-4" /> GitHub
            </a>
          </div>
        </div>
        <div className="rise relative mx-auto w-full max-w-[380px] lg:max-w-[400px]" style={{ animationDelay: "0.12s" }}>
          <Tilt>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={site.photo}
              alt="Portrait of Anisha Gupta"
              width={460}
              height={460}
              className="photo-blob block w-full border-[10px] border-card shadow-lift"
            />
          </Tilt>
          <Bubbles />
        </div>
      </section>

      <section className="wrap pt-20 lg:pt-12" aria-label="Ask a question">
        <AskBar />
      </section>

      <nav className="wrap grid gap-4 pt-5 md:grid-cols-3" aria-label="Sections">
        {sections.map((x) => (
          <Tilt key={x.href} className="flex">
            <Link
            href={x.href}
            className={`tile group flex w-full flex-col transition duration-300 hover:shadow-lift ${x.tint}`}
          >
            <span className="flex items-center justify-between">
              <span className="font-display text-3xl">
                <span aria-hidden className="sticker mr-2 inline-block">{x.icon}</span>
                {x.title}
              </span>
              <span className="grid h-10 w-10 place-items-center rounded-full bg-card text-acc shadow-soft transition group-hover:translate-x-1">
                <ArrowRight className="h-5 w-5" />
              </span>
            </span>
            <span className="mt-2 text-[15px] leading-relaxed text-mut">{x.note}</span>
            </Link>
          </Tilt>
        ))}
      </nav>
    </>
  );
}
