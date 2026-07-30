import React from "react";
import { personal } from "../mock/mock";
import { useTime } from "../hooks/useReveal";

export default function Footer() {
  const time = useTime(personal.timezone);
  return (
    <footer className="relative overflow-hidden border-t border-white/10">
      {/* Big wordmark */}
      <div className="px-6 pb-10 pt-20 md:px-10">
        <div className="mx-auto max-w-[1600px]">
          <div className="flex items-end justify-between gap-6">
            <p className="max-w-md font-mono text-[11px] uppercase leading-relaxed tracking-[0.22em] text-white/50">
              © {new Date().getFullYear()} {personal.name} — designed & built with obsession in {personal.location.split(",")[0]}.
            </p>
            <p className="hidden font-mono text-[11px] uppercase tracking-[0.22em] text-white/50 md:block">
              {time} — {personal.location}
            </p>
          </div>

          <h2 className="mt-8 select-none font-display text-[clamp(3.5rem,20vw,17rem)] font-medium leading-[0.82] tracking-[-0.05em]">
            <span className="block">{personal.firstName.toLowerCase()}</span>
            <span style={{ fontFamily: "'Instrument Serif', serif" }} className="block italic text-white/40">{personal.lastName.toLowerCase()}.</span>
          </h2>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 font-mono text-[11px] uppercase tracking-[0.22em] text-white/40">
            <div className="flex items-center gap-3">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              {personal.status}
            </div>
            <a href="#top" data-cursor="hover" className="transition-colors hover:text-white">
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
