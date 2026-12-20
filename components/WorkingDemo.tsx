"use client";

import { RouteLink as Link } from "./RouteLink";
import { useRef, useState } from "react";
import { ArrowUpRight, Play, X } from "lucide-react";
import { demos } from "@/content/demos";
import { site } from "@/content/site";
import { ProjectDemo } from "./ProjectDemo";

export function WorkingDemo() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<typeof demos[number] | null>(null);
  const active = selected ?? demos[0];

  return (
    <>
      <p className="hero-role font-semibold">
        {site.tagline.lead}{" "}
        <button className="demo-trigger" type="button" aria-haspopup="dialog" onClick={() => {
          setSelected(demos[0]);
          dialog.current?.showModal();
        }}>
          {site.tagline.action} <Play aria-hidden fill="currentColor" />
        </button>
      </p>
      <dialog className="demo-dialog" ref={dialog} aria-labelledby="demo-title"
        onClose={() => setSelected(null)}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        onKeyDown={event => {
          if (event.key === "Escape" && dialog.current?.querySelector("[role=note]")) event.preventDefault();
        }}>
        <div className="demo-body" style={{ viewTransitionName: `work-${active.slug}` }}>
          <div className="flex items-center justify-between">
            <span className="kicker">Interactive examples</span>
            <button type="button" className="grid h-10 w-10 place-items-center rounded-full bg-lav" aria-label="Close demo"
              onClick={() => dialog.current?.close()}><X size={18} /></button>
          </div>
          <div role="group" aria-label="Choose a project" className="demo-picker">
            {demos.map(demo => (
              <button key={demo.slug} type="button" aria-pressed={active === demo}
                onClick={() => setSelected(demo)}>{demo.name}</button>
            ))}
          </div>
          <h2 id="demo-title" aria-live="polite" className="font-display">{active.title}</h2>
          {selected && <ProjectDemo key={active.slug} slug={active.slug} />}
          <Link href={`/work/${active.slug}/`} className="inline-flex items-center gap-1 text-sm font-bold text-acc hover:underline">
            How {active.name} works <ArrowUpRight size={16} />
          </Link>
        </div>
      </dialog>
    </>
  );
}
