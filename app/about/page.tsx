import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, FileText, GraduationCap, Trophy } from "lucide-react";
import { CityJourney } from "@/components/CityJourney";
import { about, site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: "About Anisha Gupta: education, experience, skills and achievements.",
};

export default function AboutPage() {
  return (
    <div className="wrap pt-7 sm:pt-10">
      <section className="grid items-start gap-6 lg:grid-cols-[1fr_1.5fr] lg:gap-x-14">
        <header className="lg:col-start-2">
          <p className="kicker">About</p>
          <h1 className="mt-3 text-[32px] leading-[1.08] sm:text-[46px]">
            A little more <span className="grad-text italic">about me.</span>
          </h1>
          <p className="mt-5 text-base leading-relaxed">{about.opening}</p>
        </header>
        <div className="mx-auto w-full max-w-[410px] lg:col-start-1 lg:row-span-2 lg:row-start-1">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={site.photo} alt="Anisha Gupta by the waterfront with the Manhattan skyline behind her" width={672} height={742} className="mx-auto block w-4/5 max-w-[350px] rounded-2xl lg:w-full" />
          <CityJourney />
        </div>
        <div className="lg:col-start-2">
          <div className="space-y-4 text-base leading-relaxed text-mut">
            {about.paragraphs.map(text => <p key={text}>{text}</p>)}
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

      <nav aria-label="More about Anisha" className="mt-8 grid gap-4 sm:grid-cols-2">
        <Link href="/education/" id="edu" className="tile flex items-center gap-4 bg-sky font-display text-2xl transition hover:shadow-lift">
          <GraduationCap /> Education <ArrowUpRight className="ml-auto" />
        </Link>
        <Link href="/skills/" id="skills" className="tile flex items-center gap-4 bg-lav font-display text-2xl transition hover:shadow-lift">
          <Trophy /> Skills &amp; Awards <ArrowUpRight className="ml-auto" />
        </Link>
      </nav>

    </div>
  );
}
