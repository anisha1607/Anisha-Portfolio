import { useRef, type TouchEvent } from "react";

export function useSwipe(step: (direction: number) => void) {
  const start = useRef<{ clientX: number; clientY: number } | null>(null);
  return {
    onTouchStart({ touches }: TouchEvent) {
      start.current = touches.length === 1 ? touches[0] : null;
    },
    onTouchEnd({ changedTouches }: TouchEvent) {
      if (!start.current) return;
      const dx = changedTouches[0].clientX - start.current.clientX;
      const dy = changedTouches[0].clientY - start.current.clientY;
      start.current = null;
      if (Math.abs(dx) > Math.max(50, Math.abs(dy) * 1.5)) step(dx < 0 ? 1 : -1);
    },
  };
}
