import type { Metadata } from "next";
import { ExperienceBoard } from "@/components/ExperienceBoard";

export const metadata: Metadata = {
  title: "Experience",
  description: "Where Anisha Gupta has worked: Amazon, Shell, Contlo, Jio Platforms, Schneider Electric and research at Columbia University Irving Medical Center.",
};

export default function ExperiencePage() {
  return (
    <section className="wrap pt-14 sm:pt-20">
      <p className="kicker">Experience</p>
      <h1 className="mt-3 text-5xl leading-[1.05] sm:text-6xl">
        Where I&apos;ve <span className="grad-text italic">worked.</span>
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-mut">
        Five jobs and one research gig. Each row is the one-minute version. Open one and it turns into a short story with
        chapters.
      </p>
      <div className="mt-9">
        <ExperienceBoard />
      </div>
    </section>
  );
}
