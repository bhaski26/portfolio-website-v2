import React, { useEffect, useState } from "react";
import { useTime } from "../hooks/useReveal";
import { personal } from "../mock/mock";

const links = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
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

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-[backdrop-filter,background-color,border-color] duration-500 ${
          scrolled
            ? "border-b border-white/10 bg-black/60 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-5 md:px-10">
          <a
            href="#top"
            data-cursor="hover"
            className="group flex items-center gap-3 font-display text-lg tracking-tight"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
            </span>
            <span>{personal.firstName}<span className="text-white/40">/</span>{personal.lastName}</span>
          </a>

          <ul className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.02] px-2 py-1.5 backdrop-blur md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  data-cursor="hover"
                  href={l.href}
                  className="group relative inline-flex items-center rounded-full px-4 py-1.5 font-mono text-xs uppercase tracking-[0.18em] text-white/70 transition-colors hover:text-white"
                >
                  <span className="relative">{l.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-4 md:flex">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-white/50">
              {personal.location.split(",")[0]} · {time}
            </span>
            <a
              href="#contact"
              data-cursor="hover"
              className="group inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] text-black transition-colors hover:bg-white"
            >
              Let's talk
              <span className="transition-transform group-hover:translate-x-0.5">→</span>
            </a>
          </div>

          <button
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 md:hidden"
            aria-label="menu"
          >
            <span className={`relative block h-px w-4 bg-white transition-transform ${open ? "translate-y-px rotate-45" : "-translate-y-1"}`} />
            <span className={`relative -ml-4 block h-px w-4 bg-white transition-transform ${open ? "-rotate-45" : "translate-y-1"}`} />
          </button>
        </nav>
      </header>

      {/* Mobile menu */}
      <div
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
