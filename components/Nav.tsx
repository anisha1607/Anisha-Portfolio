"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles } from "lucide-react";
import { nav, site } from "@/content/site";
import { ThemeToggle } from "./ThemeToggle";

export function Nav() {
  const path = usePathname() || "/";
  const active = (href: string) => (href === "/" ? path === "/" : path.startsWith(href.replace(/\/$/, "")));

  return (
    <header className="wrap sticky top-3 z-40 pt-3 sm:top-5 sm:pt-5">
      <nav
        aria-label="Main"
        className="flex items-center justify-between gap-2 rounded-full bg-card/75 py-2 pl-5 pr-2 shadow-soft backdrop-blur-md sm:pl-7"
      >
        <Link href="/" aria-label={`${site.name}, home`} className="font-display text-xl sm:text-[22px]">
          <span className="sm:hidden">Anisha</span>
          <span className="hidden sm:inline">{site.name}</span>
        </Link>
        <div className="flex items-center gap-1">
          <ul className="flex items-center text-[13px] font-medium sm:gap-1 sm:text-sm">
            {nav.map((item) => (
              <li key={item.href} className={item.href === "/" || item.href === "/ask/" ? "hidden sm:block" : ""}>
                <Link
                  href={item.href}
                  aria-current={active(item.href) ? "page" : undefined}
                  className={`block rounded-full px-3 py-2 transition sm:px-4 ${
                    active(item.href) ? "bg-lav text-acc" : "text-mut hover:text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <ThemeToggle />
        </div>
      </nav>
      {!path.startsWith("/ask") && (
        <Link
          href="/ask/"
          aria-label="Ask my portfolio a question"
          className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-ink text-bg shadow-lift sm:hidden"
        >
          <Sparkles className="h-6 w-6" />
        </Link>
      )}
    </header>
  );
}
