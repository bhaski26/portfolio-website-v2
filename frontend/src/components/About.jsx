import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useReveal } from "../hooks/useReveal";
import { personal, researchInterests } from "../data/portfolioData";
import { SplitText } from "./AnimatedText";

export default function About() {
  const [ref, visible] = useReveal();
  const prefersReduced = useReducedMotion();

  const headlineLines = [
    "Engineering intelligent",
    "systems grounded in",
    "mathematics and",
    <em
      key="e"
      style={{ fontFamily: "'Instrument Serif', serif" }}
      className="text-white/80"
    >
      simulation.
    </em>,
  ];

  return (
    <section id="about" className="relative border-t border-white/10 py-24 md:py-40">
      <div ref={ref} className="mx-auto max-w-[1600px] px-5 md:px-10">
        <SectionLabel index="01" title="About" />

        <div className="mt-14 grid gap-12 md:mt-16 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-7 md:col-start-1">
            <h2 className="font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl md:text-7xl">
              {headlineLines.map((line, i) => (
                <motion.span
                  key={i}
                  initial={prefersReduced ? false : { opacity: 0, y: 30 }}
                  animate={visible || prefersReduced ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * 0.1, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                  className="block"
                >
                  {line}
                </motion.span>
              ))}
            </h2>
          </div>

          <div className="space-y-6 text-white/75 md:col-span-4 md:col-start-9">
            <SplitText
              as="p"
              text={personal.longBio}
              className="text-base leading-relaxed sm:text-lg"
              delay={0.15}
              stagger={0.012}
            />
            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={visible || prefersReduced ? { opacity: 1 } : {}}
              transition={{ delay: 0.5, duration: 0.7 }}
              className="flex flex-wrap gap-2 pt-2"
            >
              {personal.aboutTags.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/15 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-white/75"
                >
                  {t}
                </span>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Research & Technical Interests — integrated naturally without altering navigation */}
        <div className="mt-16 grid gap-8 border-t border-white/10 pt-12 md:mt-20 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/55">
              Research &amp; Technical Interests
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/60">
              Areas of ongoing technical study and engineering exploration, distinct from formal academic publications.
            </p>
          </div>
          <ul className="flex flex-wrap items-start gap-2.5 md:col-span-7 md:col-start-6">
            {researchInterests.map((interest) => (
              <li
                key={interest}
                className="rounded-full border border-white/15 bg-white/[0.02] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-white/80 transition-colors hover:border-[var(--accent)]/50 hover:text-white"
              >
                {interest}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function SectionLabel({ index, title }) {
  return (
    <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.22em] text-white/55">
      <span>{index}</span>
      <span aria-hidden="true" className="h-px w-10 bg-white/30" />
      <span>{title}</span>
    </div>
  );
}
