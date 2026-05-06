import React from "react";
import { motion } from "framer-motion";
import { education } from "../mock/mock";
import { useReveal } from "../hooks/useReveal";
import { SectionLabel } from "./About";

export default function Experience() {
  const [ref, visible] = useReveal();
  return (
    <section id="experience" ref={ref} className="relative border-t border-white/10 py-28 md:py-40">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <SectionLabel index="04" title="Education" />

        <div className="mt-16 grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="font-display text-4xl leading-tight tracking-tight md:text-6xl">
              Building the
              <span style={{ fontFamily: "'Instrument Serif', serif" }} className="italic text-white/80"> foundation</span>
              <br />
              with curiosity.
            </h2>
            <p className="mt-6 max-w-sm text-white/60">
              Consistent academic record, strong fundamentals and a habit of shipping projects alongside the curriculum.
            </p>
          </div>

          <ol className="md:col-span-7 md:col-start-6">
            {education.map((e, i) => (
              <motion.li
                key={e.role}
                initial={{ opacity: 0, y: 30 }}
                animate={visible ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.12, duration: 0.8 }}
                className="group grid grid-cols-12 items-start gap-4 border-t border-white/10 py-8 transition-colors first:border-t-0 hover:bg-white/[0.015]"
              >
                <div className="col-span-12 md:col-span-4 font-mono text-[11px] uppercase tracking-[0.22em] text-white/50">
                  {e.year}
                  <div className="mt-2 inline-flex rounded-full border border-[var(--accent)]/40 px-2.5 py-1 text-[10px] tracking-[0.18em] text-[var(--accent)]">
                    {e.score}
                  </div>
                </div>
                <div className="col-span-12 md:col-span-8">
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <h3 className="font-display text-2xl tracking-tight md:text-3xl">{e.role}</h3>
                  </div>
                  <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.22em] text-white/50">
                    {e.company} · {e.location}
                  </div>
                  <p className="mt-3 max-w-xl text-white/60">{e.note}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
