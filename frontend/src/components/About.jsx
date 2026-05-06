import React from "react";
import { motion } from "framer-motion";
import { useReveal } from "../hooks/useReveal";
import { personal } from "../mock/mock";

export default function About() {
  const [ref, visible] = useReveal();
  return (
    <section id="about" className="relative border-t border-white/10 py-28 md:py-40">
      <div ref={ref} className="mx-auto max-w-[1600px] px-6 md:px-10">
        <SectionLabel index="01" title="About" />

        <div className="mt-16 grid gap-12 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-7 md:col-start-1">
            <h2 className="font-display text-4xl leading-[1.05] tracking-tight md:text-7xl">
              {["I design and engineer", "interfaces that feel", "like they were", <em key="e" style={{ fontFamily: "'Instrument Serif', serif" }} className="text-white/80">inevitable.</em>].map((line, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  animate={visible ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * 0.12, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="block"
                >
                  {line}
                </motion.span>
              ))}
            </h2>
          </div>

          <div className="md:col-span-4 md:col-start-9 space-y-6 text-white/70">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-lg leading-relaxed"
            >
              {personal.longBio}
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              animate={visible ? { opacity: 1 } : {}}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="flex flex-wrap gap-2 pt-2"
            >
              {["Berlin", "Independent", "Multidisciplinary", "Available"].map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/15 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-white/70"
                >
                  {t}
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SectionLabel({ index, title }) {
  return (
    <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.22em] text-white/50">
      <span>{index}</span>
      <span className="h-px w-10 bg-white/30" />
      <span>{title}</span>
    </div>
  );
}
