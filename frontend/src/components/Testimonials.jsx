import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, BadgeCheck } from "lucide-react";
import { certifications, achievements } from "../data/portfolioData";
import { useReveal } from "../hooks/useReveal";
import { SectionLabel } from "./About";

export default function Testimonials() {
  const [ref, visible] = useReveal();
  const prefersReduced = useReducedMotion();

  return (
    <section id="credentials" ref={ref} className="relative border-t border-white/10 py-28 md:py-40">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <SectionLabel index="05" title="Certifications & Highlights" />

        <div className="mt-10 grid gap-10 md:grid-cols-12">
          <h2 className="max-w-3xl font-display text-4xl leading-[1.05] tracking-tight md:col-span-7 md:text-6xl">
            Always
            <span
              style={{ fontFamily: "'Instrument Serif', serif" }}
              className="italic text-white/80"
            >
              {" "}
              learning.
            </span>
          </h2>
          <p className="self-end text-white/60 md:col-span-4 md:col-start-9">
            Verified credentials and key engineering highlights across simulation, AI/ML, and software systems.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {certifications.map((c, i) => (
            <motion.a
              key={c.title}
              href={c.url}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="hover"
              initial={prefersReduced ? false : { opacity: 0, y: 30 }}
              animate={visible || prefersReduced ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08, duration: 0.7 }}
              className="group relative flex h-full flex-col justify-between rounded-xl border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-[var(--accent)]/60 hover:bg-white/[0.04]"
            >
              <div className="flex items-start justify-between">
                <BadgeCheck aria-hidden="true" className="h-5 w-5 text-[var(--accent)]" />
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 text-white/40 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                />
              </div>
              <div className="mt-10">
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/50">
                  {c.issuer} · {c.year}
                </div>
                <h3 className="mt-3 font-display text-xl leading-snug tracking-tight">
                  {c.title}
                </h3>
              </div>
              <div className="mt-6 border-t border-white/10 pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">
                Verify credential →
              </div>
            </motion.a>
          ))}
        </div>

        {/* Highlights list — exact original typography */}
        <div className="mt-20 grid gap-10 border-t border-white/10 pt-16 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/50">
              Highlights
            </div>
            <h3 className="mt-4 font-display text-3xl leading-tight tracking-tight md:text-4xl">
              Highlights worth
              <span
                style={{ fontFamily: "'Instrument Serif', serif" }}
                className="italic text-white/80"
              >
                {" "}
                noting.
              </span>
            </h3>
          </div>
          <ul className="divide-y divide-white/10 border-y border-white/10 md:col-span-7 md:col-start-6">
            {achievements.map((a, i) => (
              <motion.li
                key={i}
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={visible || prefersReduced ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.07, duration: 0.6 }}
                className="flex items-start gap-5 py-5"
              >
                <span className="mt-1 shrink-0 font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--accent)]">
                  0{i + 1}
                </span>
                <span className="text-white/80">{a}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
