"use client";

import { useEffect, useState } from "react";

const colors = ["#C9B8FF", "#FFC2A6", "#A9EBCB", "#FFE48A", "#F9A8C9", "#A9D2FF"];
type Burst = { id: number; x: number; y: number };

/** A small burst of dots wherever you click. */
export function ClickPop() {
  const [bursts, setBursts] = useState<Burst[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id = 0;
    const onDown = (e: PointerEvent) => {
      const burst = { id: ++id, x: e.clientX, y: e.clientY };
      setBursts((b) => [...b.slice(-4), burst]);
      setTimeout(() => setBursts((b) => b.filter((x) => x.id !== burst.id)), 650);
    };
    window.addEventListener("pointerdown", onDown);
    return () => window.removeEventListener("pointerdown", onDown);
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[80]">
      {bursts.map((b) =>
        Array.from({ length: 8 }, (_, i) => (
          <span
            key={`${b.id}-${i}`}
            className="pop-dot"
            style={
              {
                left: b.x,
                top: b.y,
                background: colors[(b.id + i) % colors.length],
                "--tx": `${Math.cos((i / 8) * Math.PI * 2) * 34}px`,
                "--ty": `${Math.sin((i / 8) * Math.PI * 2) * 34}px`,
              } as React.CSSProperties
            }
          />
        )),
      )}
    </div>
  );
}
