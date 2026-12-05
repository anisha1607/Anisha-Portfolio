import type { Metadata } from "next";
import { Ask } from "@/components/Ask";

export const metadata: Metadata = {
  title: "Ask",
  description: "Ask a question about Anisha Gupta's work. Answers are quotes from this site, found in your browser.",
};

export default function AskPage() {
  return (
    <div className="wrap pt-14 sm:pt-20">
      <section>
        <p className="kicker">Ask</p>
        <h1 className="mt-3 text-5xl leading-[1.05] sm:text-6xl">
          Ask my portfolio <span className="grad-text italic">anything.</span>
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-mut">
          A small search engine, built the way I build retrieval at work. It answers only with passages from this site and
          links each one to its source. If it does not know, it says so.
        </p>
        <div className="mt-8 max-w-3xl">
          <Ask />
        </div>
      </section>
    </div>
  );
}
