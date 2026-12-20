"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, Search, X } from "lucide-react";
import { nav, site } from "@/content/site";
import { RouteLink as Link, useRouteMotion } from "./RouteLink";
import { ThemeToggle } from "./ThemeToggle";

export function Nav() {
  const path = usePathname() || "/";
  useRouteMotion(path);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => setOpen(false), [path]);
  const active = (href: string) => (href === "/" ? path === "/" : path.startsWith(href.replace(/\/$/, "")));

  return (
    <header className="site-nav sticky top-0 z-40 bg-bg/80 backdrop-blur-md">
      <nav
        aria-label="Main"
        className="wrap relative flex items-center justify-between gap-2 py-3 max-sm:!px-3 sm:py-5"
        onBlur={(event) => {
          if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape" && open) {
            setOpen(false);
            toggle.current?.focus();
          }
        }}
      >
        <Link href="/" aria-label={`${site.name}, home`} className="group flex items-center gap-2 font-display text-xl tracking-tight sm:text-[23px]">
          <svg aria-hidden viewBox="0 0 55 43" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="w-11 text-acc">
            <path d="M3 34C8 25 20 7 25 5C28 4 18 30 21 34M3 25C9 23 21 20 29 20" />
            <path d="M47 13C52 3 39 8 32 17C21 31 27 37 44 22C43 31 38 40 30 40C20 40 32 30 52 26" />
          </svg>
          <span className="min-[370px]:hidden">Anisha</span>
          <span className="hidden min-[370px]:inline">{site.name}</span>
        </Link>
        <button
          ref={toggle}
          type="button"
          className="order-last grid h-10 w-10 place-items-center rounded-full bg-ink text-bg lg:hidden"
          onClick={() => setOpen(!open)}
          aria-controls="site-nav"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
        >
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>
        <ul id="site-nav" className={`${open ? "flex" : "hidden"} absolute inset-x-3 top-full flex-col rounded-2xl border border-line bg-card p-3 text-sm font-semibold shadow-lift lg:static lg:flex lg:flex-row lg:items-center lg:gap-1 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none`}>
            {nav.map((item) => (
              <li key={item.href} className={item.href === "/ask/" ? "hidden lg:block" : ""}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active(item.href) ? "page" : undefined}
                  className={`nav-link relative flex items-center gap-1.5 whitespace-nowrap px-3 py-3 transition max-lg:after:hidden lg:px-2 lg:py-2 xl:px-3 ${
                    active(item.href) ? "text-acc max-lg:rounded-xl max-lg:bg-lav" : "hover:text-acc"
                  }`}
                >
                  {item.href === "/ask/" && <Search size={16} aria-hidden />}
                  {item.label}
                  {active(item.href) && <span aria-hidden className="nav-ink hidden lg:block" />}
                </Link>
              </li>
            ))}
        </ul>
        <div className="flex items-center gap-2 max-lg:ml-auto">
          <Link href="/ask/" aria-label="Ask" className="grid h-10 w-10 place-items-center text-acc lg:hidden"><Search size={19} /></Link>
          <ThemeToggle />
          <a href={`mailto:${site.email}`} className="btn btn-primary hidden whitespace-nowrap !py-2.5 min-[1150px]:inline-flex">
            Say hello <ArrowUpRight size={16} />
          </a>
        </div>
      </nav>
    </header>
  );
}
