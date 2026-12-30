import React from "react";

export default function Marquee({ items = [], speed = 35 }) {
  const row = [...items, ...items, ...items];
  return (
    <div aria-hidden="true" className="relative overflow-hidden border-y border-white/10 py-6">
      <div
        className="flex w-max animate-marquee items-center gap-12 whitespace-nowrap font-display text-3xl tracking-tight md:text-5xl"
        style={{ animationDuration: `${speed}s` }}
      >
        {row.map((it, i) => (
          <span key={i} className="flex items-center gap-12 text-white/80">
            <span>{it}</span>
            <span className="text-[var(--accent)]">●</span>
          </span>
        ))}
      </div>
    </div>
  );
}
