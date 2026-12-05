"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";

const examples = ["What did she build at Amazon?", "Has she worked with RAG?", "How does she evaluate LLMs?"];

/** The question box on the home page. It hands the question to the Ask page. */
export function AskBar() {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [hint, setHint] = useState("");

  // type the example questions into the empty box, one after another
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setHint("Ask my portfolio anything");
    let which = 0;
    let at = 0;
    let dir = 1;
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
    timer = setTimeout(tick, 900);
    return () => clearTimeout(timer);
  }, []);

  const go = (text: string) => text.trim() && router.push(`/ask/?q=${encodeURIComponent(text.trim())}`);

  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          go(q);
        }}
        className="flex items-center gap-2 rounded-full bg-card p-2 pl-5 shadow-soft transition focus-within:shadow-lift"
      >
        <Sparkles className="h-5 w-5 shrink-0 text-acc" aria-hidden />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={hint || " "}
          aria-label="Ask a question about Anisha's work"
          className="min-w-0 flex-1 bg-transparent py-2 outline-none placeholder:text-mut"
        />
        <button type="submit" aria-label="Ask" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink text-bg transition hover:scale-105">
          <ArrowRight className="h-5 w-5" />
        </button>
      </form>
      <div className="mt-3 flex flex-wrap gap-2">
        {examples.map((x) => (
          <button
            key={x}
            type="button"
            onClick={() => go(x)}
            className="rounded-full bg-card/70 px-3.5 py-1.5 text-[13px] font-medium text-acc transition hover:-translate-y-0.5 hover:bg-card"
          >
            {x}
          </button>
        ))}
      </div>
    </div>
  );
}
