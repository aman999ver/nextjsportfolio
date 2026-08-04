"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { nav, site } from "@/lib/data";

function SunIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="12" r="4.5" />
      <path d="M12 2.5v2.5M12 19v2.5M4.4 4.4l1.8 1.8M17.8 17.8l1.8 1.8M2.5 12H5M19 12h2.5M4.4 19.6l1.8-1.8M17.8 6.2l1.8-1.8" strokeLinecap="round" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.8 6.8 0 0 0 10.5 10.5Z" strokeLinejoin="round" />
    </svg>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isLight = mounted && resolvedTheme === "light";
  const headerClassName = `fixed top-0 z-50 w-full transition-all duration-300 ${
    scrolled
      ? isLight
        ? "border-b border-line-light bg-white/90 backdrop-blur-md"
        : "border-b border-line bg-bg/80 backdrop-blur-md"
      : "border-b border-transparent"
  }`;
  const navLinkClassName = `underline-link font-mono text-sm transition-colors ${
    isLight ? "text-text-secondaryLight hover:text-accent-blue" : "text-text-secondary hover:text-accent-blue"
  }`;
  const mobileLinkClassName = `font-mono text-sm transition-colors ${
    isLight ? "text-text-secondaryLight hover:text-accent-blue" : "text-text-secondary hover:text-accent-blue"
  }`;

  return (
    <header className={headerClassName}>
      <div className="container-page flex h-16 items-center justify-between">
        <a
          href="#home"
          className={`font-display text-lg font-semibold tracking-tight transition-colors ${
            isLight ? "text-text-primaryLight hover:text-accent-blue" : "text-text-primary hover:text-accent-blue"
          }`}
        >
          {site.name.split(" ")[0]}
          <span className="text-accent-blue">.</span>
          {site.name.split(" ")[1]}
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={navLinkClassName}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            aria-label="Toggle color theme"
            onClick={() => setTheme(isLight ? "dark" : "light")}
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-line text-text-secondary transition-colors hover:text-accent-blue md:flex"
          >
            {mounted && (isLight ? <MoonIcon /> : <SunIcon />)}
          </button>
          <a
            href="#contact"
            className="hidden rounded-pill bg-accent-blue px-4 py-2 font-mono text-xs font-medium text-white transition-colors hover:bg-accent-violet sm:inline-flex"
          >
            Start a project
          </a>
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line md:hidden"
          >
            <div className="flex flex-col gap-1">
              <span
                className={`block h-[1.5px] w-4 bg-current transition-transform ${open ? "translate-y-[3px] rotate-45" : ""}`}
              />
              <span
                className={`block h-[1.5px] w-4 bg-current transition-transform ${open ? "-translate-y-[3px] -rotate-45" : ""}`}
              />
            </div>
          </button>
        </div>
      </div>

      {open ? (
        <div className={`overflow-hidden border-b md:hidden ${isLight ? "border-line-light bg-white/95" : "border-line bg-bg"}`}>
          <div className="container-page flex flex-col gap-4 py-6">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={mobileLinkClassName}
              >
                {item.label}
              </a>
            ))}
            <button
              onClick={() => setTheme(isLight ? "dark" : "light")}
              className={`flex items-center gap-2 font-mono text-sm transition-colors ${
                isLight ? "text-text-secondaryLight hover:text-accent-blue" : "text-text-secondary hover:text-accent-blue"
              }`}
            >
              {mounted && (isLight ? <MoonIcon /> : <SunIcon />)}
              Toggle theme
            </button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
