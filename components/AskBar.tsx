"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, Search } from "lucide-react";

const examples = ["What did she build at Amazon?", "Has she worked with RAG?", "How does she evaluate LLMs?"];

/** The question box on the home page. It hands the question to the Ask page. */
export function AskBar() {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [hint, setHint] = useState(examples[0]);

  // type the example questions into the empty box, one after another
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setHint("Ask my portfolio anything");
    let which = 0;
    let at = examples[0].length;
    let dir = -1;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const text = examples[which];
      at += dir;
      setHint(text.slice(0, at));
      let wait = dir > 0 ? 55 : 22;
      if (at === text.length) (dir = -1), (wait = 1600);
      if (at === 0) (dir = 1), (which = (which + 1) % examples.length), (wait = 350);
      timer = setTimeout(tick, wait);
    };
    timer = setTimeout(tick, 3200);
    return () => clearTimeout(timer);
  }, []);

  const go = () => {
    const question = q.trim() || examples.find((example) => example.startsWith(hint));
    router.push(question ? `/ask/?q=${encodeURIComponent(question)}` : "/ask/");
  };

  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          go();
        }}
        className="flex items-center gap-2 rounded-full border border-ink/15 bg-card p-1.5 pl-4 shadow-soft transition focus-within:border-acc focus-within:shadow-lift"
      >
        <Search className="h-4 w-4 shrink-0 text-acc" aria-hidden />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={hint || " "}
          aria-label="Ask a question about Anisha's work"
          className="min-w-0 flex-1 bg-transparent py-2 text-sm outline-none placeholder:text-mut"
        />
        <button type="submit" aria-label="Ask" className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-lav text-ink transition hover:scale-105">
          <ArrowRight className="h-5 w-5" />
        </button>
      </form>
    </div>
  );
}
