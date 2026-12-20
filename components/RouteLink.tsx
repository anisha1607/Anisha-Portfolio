"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { type ComponentProps, useLayoutEffect } from "react";

// Next's router.push returns before the next screen has mounted.
let finish: (() => void) | undefined;

export function useRouteMotion(path: string) {
  useLayoutEffect(() => { finish?.(); }, [path]);
}

export function RouteLink({ href, onClick, ...props }: ComponentProps<typeof Link>) {
  const router = useRouter();
  return (
    <Link {...props} href={href} onClick={event => {
      onClick?.(event);
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.altKey || event.ctrlKey || event.shiftKey ||
        typeof href !== "string" || !href.startsWith("/") || href.includes("#") || props.target ||
        !document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches ||
        new URL(event.currentTarget.href).pathname === location.pathname) return;

      event.preventDefault();
      document.startViewTransition(() => new Promise<void>(resolve => {
        // Never hold the old screen while a slow route downloads.
        const timer = window.setTimeout(done, 450);
        function done() {
          window.clearTimeout(timer);
          if (finish === done) finish = undefined;
          resolve();
        }
        finish = done;
        router.push(href);
      }));
    }} />
  );
}
