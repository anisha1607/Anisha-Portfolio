"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const blobs = [
  { cls: "-right-16 -top-20 h-[420px] w-[420px]", color: "var(--blob-1)", depth: 28 },
  { cls: "-left-32 top-[420px] h-[360px] w-[360px]", color: "var(--blob-2)", depth: -40 },
  { cls: "-bottom-16 right-[20%] h-[300px] w-[300px]", color: "var(--blob-3)", depth: 55 },
];

/** Soft background blobs that drift a little with the pointer. */
export function Blobs() {
  const section = usePathname().split("/")[1];
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const x = e.clientX / window.innerWidth - 0.5;
        const y = e.clientY / window.innerHeight - 0.5;
        refs.current.forEach((el, i) => {
          if (el) el.style.transform = `translate(${x * blobs[i].depth}px, ${y * blobs[i].depth}px)`;
        });
      });
    };
    window.addEventListener("pointermove", onMove);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div data-atmosphere={section} aria-hidden>
      {blobs.map((b, i) => (
        <div
          key={b.cls}
          ref={(el) => {
            refs.current[i] = el;
          }}
          className={`blob ${b.cls}`}
          style={{ backgroundColor: b.color }}
          aria-hidden
        />
      ))}
    </div>
  );
}
