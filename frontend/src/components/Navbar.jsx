import React, { useEffect, useState } from "react";
import { useTime } from "../hooks/useReveal";
import { personal } from "../data/portfolioData";

const links = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const time = useTime(personal.timezone);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[10000] focus:rounded-full focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-[0.18em] focus:text-black"
      >
        Skip to main content
      </a>

      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-[backdrop-filter,background-color,border-color] duration-500 ${
          scrolled
            ? "border-b border-white/10 bg-black/60 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-5 py-5 md:px-10"
        >
          <a
            href="#top"
            data-cursor="hover"
            className="group flex shrink-0 items-center gap-3 whitespace-nowrap font-display text-lg tracking-tight"
          >
            <span aria-hidden="true" className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
            </span>
            <span>
              {personal.firstName}
              <span className="text-white/40">/</span>
              {personal.lastName}
            </span>
          </a>

          <ul className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.02] px-2 py-1.5 backdrop-blur md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  data-cursor="hover"
                  href={l.href}
                  className="group relative inline-flex items-center whitespace-nowrap rounded-full px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.16em] text-white/75 transition-colors hover:text-white lg:px-4 lg:tracking-[0.18em]"
                >
                  <span className="relative">{l.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden shrink-0 items-center gap-4 md:flex">
            <span className="hidden whitespace-nowrap font-mono text-xs uppercase tracking-[0.18em] text-white/50 xl:inline-block">
              {personal.location.split(",")[0]} · {time}
            </span>
            <a
              href="#contact"
              data-cursor="hover"
              className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[var(--accent)] px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] text-black transition-colors hover:bg-white"
            >
              Let&apos;s talk
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                →
              </span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 md:hidden"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-nav-menu"
          >
            <span
              aria-hidden="true"
              className={`relative block h-px w-4 bg-white transition-transform ${
                open ? "translate-y-px rotate-45" : "-translate-y-1"
              }`}
            />
            <span
              aria-hidden="true"
              className={`relative -ml-4 block h-px w-4 bg-white transition-transform ${
                open ? "-rotate-45" : "translate-y-1"
              }`}
            />
          </button>
        </nav>
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-nav-menu"
        aria-hidden={!open}
        className={`fixed inset-0 z-40 bg-black/95 backdrop-blur-2xl transition-opacity duration-500 md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="flex h-full flex-col justify-between px-6 pb-10 pt-28">
          <ul className="space-y-2">
            {links.map((l, i) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  tabIndex={open ? 0 : -1}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-3 border-b border-white/10 py-4 font-display text-4xl tracking-tight"
                >
                  <span className="font-mono text-xs text-white/40">0{i + 1}</span>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/50">
            {personal.location} — {time}
          </p>
        </div>
      </div>
    </>
  );
}
