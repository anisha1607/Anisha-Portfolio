import type { Metadata } from "next";
import { Ask } from "@/components/Ask";
import "./ask.css";

export const metadata: Metadata = {
  title: "Ask",
  description: "Ask a question about Anisha Gupta's work. Answers are quotes from this site, found in your browser.",
};

export default function AskPage() {
  return (
    <div className="wrap pt-8 sm:pt-12">
      <section>
        <p className="kicker">Ask</p>
        <h1 className="mt-3 text-5xl leading-[1.05] sm:text-6xl">
          Ask my portfolio <span className="grad-text italic">anything.</span>
        </h1>
        <Ask />
      </section>
    </div>
  );
}
