import { RouteLink as Link } from "@/components/RouteLink";
import { ArrowUpRight, FileText, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { AskBar } from "@/components/AskBar";
import { WorkingDemo } from "@/components/WorkingDemo";
import { WorkPortrait } from "@/components/WorkPortrait";
import { Linework } from "@/components/Linework";
import { Tilt } from "@/components/Tilt";
import { roles, site } from "@/content/site";
import { jobs, projects } from "@/content/work";
import "./home.css";

const sections = [
  {
    href: "/experience/",
    title: "Experience",
    shape: "contours",
    tint: "bg-lav",
    note: `Amazon, Shell + ${jobs.length - 2} more`,
  },
  {
    href: "/projects/",
    title: "Projects",
    shape: "signal",
    tint: "bg-peach",
    note: `${projects.length} AI and ML projects`,
  },
  {
    href: "/about/",
    title: "About",
    shape: "orbit",
    tint: "bg-mint",
    note: "My background & interests",
  },
] as const;

export default function Home() {
  return (
    <div className="wrap home">
      <section className="home-hero">
        <div className="rise hero-copy">
          <div className="flex items-center gap-4 text-xs font-semibold sm:text-[13px]">
            <span className="inline-flex items-center gap-2 rounded-full bg-mint px-3 py-2 text-mint-ink" title={site.openTo}>
              <span className="h-2 w-2 rounded-full bg-[#28a974]" aria-hidden /> Open to US roles
            </span>
            <span className="inline-flex items-center gap-1.5 text-mut"><MapPin size={15} />{site.location}</span>
          </div>
          <h1>Hi, I&apos;m <span className="grad-text italic">Anisha.</span></h1>
          <WorkingDemo />
          <p className="hero-blurb">{site.intro}</p>
          <nav aria-label="Roles I'm looking for" className="hero-targets">
            <span className="font-semibold">Looking for</span>
            {roles.map(role => (
              <Link key={role.id} href={`/projects/?role=${role.id}`} aria-label={`See projects for ${role.label}`}>
                {role.label} <ArrowUpRight size={13} aria-hidden />
              </Link>
            ))}
          </nav>
          <div className="hero-links flex items-center gap-2.5">
            <a className="btn btn-primary" href={site.resume} target="_blank" rel="noreferrer">
              <FileText className="h-4 w-4" /> View résumé
            </a>
            <a className="social" aria-label="LinkedIn" title="LinkedIn" href={site.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={19} />
            </a>
            <a className="social" aria-label="GitHub" title="GitHub" href={site.github} target="_blank" rel="noreferrer">
              <Github size={19} />
            </a>
            <a className="social" aria-label="Email Anisha" title={site.email} href={`mailto:${site.email}`}>
              <Mail size={19} />
            </a>
          </div>
          <div className="hero-ask"><AskBar /></div>
        </div>
        <WorkPortrait />
      </section>
      <nav className="grid gap-3 md:grid-cols-3 lg:gap-5" aria-label="Sections">
        {sections.map(x => (
          <Tilt key={x.href} className="flex">
            <Link href={x.href} style={{ viewTransitionName: `section-${x.href.split("/")[1]}` }} className={`section-link ${x.tint}`}>
              <Linework shape={x.shape} />
              <span className="section-title font-display">{x.title}</span>
              <span className="section-note">{x.note}</span>
              <ArrowUpRight className="section-go" size={23} />
            </Link>
          </Tilt>
        ))}
      </nav>
    </div>
  );
}
