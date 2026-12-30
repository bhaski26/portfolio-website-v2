import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useReveal } from "../hooks/useReveal";
import { skills } from "../data/portfolioData";
import { SectionLabel } from "./About";

export default function Skills() {
  const [ref, visible] = useReveal();
  const prefersReduced = useReducedMotion();

  return (
    <section id="skills" className="relative border-t border-white/10 py-24 md:py-40">
      <div ref={ref} className="mx-auto max-w-[1600px] px-5 md:px-10">
        <SectionLabel index="02" title="Toolkit" />

        <div className="mt-14 grid gap-x-10 gap-y-14 md:mt-16 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="font-display text-4xl leading-tight tracking-tight md:text-6xl">
              An engineering
              <span
                style={{ fontFamily: "'Instrument Serif', serif" }}
                className="italic text-white/80"
              >
                {" "}
                toolkit.
              </span>
            </h2>
            <p className="mt-6 max-w-sm text-white/65">
              Technologies and methods demonstrated directly across shipped simulation, machine learning, explainability, and full-stack software systems.
            </p>
          </div>

          <div className="md:col-span-7 md:col-start-6">
            <ul className="divide-y divide-white/10 border-y border-white/10">
              {skills.map((s, i) => (
                <motion.li
                  key={s.group}
                  initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                  animate={visible || prefersReduced ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * 0.06, duration: 0.65 }}
                  className="group grid grid-cols-1 items-baseline gap-3 py-6 sm:grid-cols-12 sm:gap-4"
                >
                  <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/55 sm:col-span-4">
                    0{i + 1} — {s.group}
                  </div>
                  <div className="flex flex-wrap gap-x-4 gap-y-2 font-display text-lg tracking-tight sm:col-span-8 md:text-2xl">
                    {s.items.map((item, j) => (
                      <span key={item} className="relative">
                        {item}
                        {j < s.items.length - 1 && (
                          <span aria-hidden="true" className="ml-4 text-white/25">
                            /
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
