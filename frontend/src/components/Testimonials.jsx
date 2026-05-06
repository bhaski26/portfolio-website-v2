import React from "react";
import { motion } from "framer-motion";
import { testimonials } from "../mock/mock";
import { useReveal } from "../hooks/useReveal";
import { SectionLabel } from "./About";
import { Quote } from "lucide-react";

export default function Testimonials() {
  const [ref, visible] = useReveal();
  return (
    <section ref={ref} className="relative border-t border-white/10 py-28 md:py-40">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <SectionLabel index="05" title="Kind Words" />

        <h2 className="mt-10 max-w-3xl font-display text-4xl leading-[1.05] tracking-tight md:text-6xl">
          What collaborators
          <span style={{ fontFamily: "'Instrument Serif', serif" }} className="italic text-white/80"> say.</span>
        </h2>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              className="group relative flex h-full flex-col justify-between rounded-xl border border-white/10 bg-white/[0.02] p-8 transition-colors hover:border-white/25 hover:bg-white/[0.04]"
            >
              <Quote className="h-6 w-6 text-[var(--accent)]" />
              <blockquote className="mt-6 font-display text-xl leading-snug tracking-tight text-white/90 md:text-2xl">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-8 border-t border-white/10 pt-5">
                <div className="font-medium text-white">{t.name}</div>
                <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-white/50">{t.title}</div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
