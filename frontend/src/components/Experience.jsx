import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { education, courseworkGroups } from "../data/portfolioData";
import { useReveal } from "../hooks/useReveal";
import { SectionLabel } from "./About";

export default function Experience() {
  const [ref, visible] = useReveal();
  const prefersReduced = useReducedMotion();
  const [activeGroup, setActiveGroup] = useState(courseworkGroups[0].category);

  const selectedGroup =
    courseworkGroups.find((g) => g.category === activeGroup) || courseworkGroups[0];

  return (
    <section id="education" ref={ref} className="relative border-t border-white/10 py-28 md:py-40">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <SectionLabel index="04" title="Education" />

        <div className="mt-16 grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="font-display text-4xl leading-tight tracking-tight md:text-6xl">
              Building the
              <span
                style={{ fontFamily: "'Instrument Serif', serif" }}
                className="italic text-white/80"
              >
                {" "}
                foundation
              </span>
              <br />
              with curiosity.
            </h2>
            <p className="mt-6 max-w-sm text-white/60">
              Mathematical rigour, core computer science theory, and applied engineering coursework paired with independent software systems.
            </p>
          </div>

          <div className="md:col-span-7 md:col-start-6">
            <ol>
              {education.map((e, i) => (
                <motion.li
                  key={e.role}
                  initial={prefersReduced ? false : { opacity: 0, y: 30 }}
                  animate={visible || prefersReduced ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * 0.12, duration: 0.8 }}
                  className="group grid grid-cols-1 items-start gap-4 border-t border-white/10 py-8 transition-colors first:border-t-0 sm:grid-cols-12 hover:bg-white/[0.015]"
                >
                  <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/50 sm:col-span-4">
                    <div>{e.year}</div>
                    <div className="mt-2 inline-flex rounded-full border border-[var(--accent)]/40 px-2.5 py-1 text-[10px] tracking-[0.18em] text-[var(--accent)]">
                      {e.score}
                    </div>
                  </div>
                  <div className="sm:col-span-8">
                    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                      <h3 className="font-display text-2xl tracking-tight md:text-3xl">
                        {e.role}
                      </h3>
                    </div>
                    <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.22em] text-white/50">
                      {e.company} · {e.location}
                    </div>
                    <p className="mt-3 max-w-xl text-white/60">{e.note}</p>
                  </div>
                </motion.li>
              ))}
            </ol>

            {/* Compact Relevant Coursework panel matching original design system typography */}
            <div className="mt-8 rounded-xl border border-white/10 bg-white/[0.02] p-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/50">
                  Relevant Coursework
                </span>
                <div
                  role="tablist"
                  aria-label="Coursework categories"
                  className="flex flex-wrap gap-2"
                >
                  {courseworkGroups.map((group) => {
                    const isSelected = group.category === selectedGroup.category;
                    return (
                      <button
                        key={group.category}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActiveGroup(group.category)}
                        data-cursor="hover"
                        className={`rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors ${
                          isSelected
                            ? "border-[var(--accent)] bg-[var(--accent)] text-black"
                            : "border-white/15 text-white/70 hover:border-white/40 hover:text-white"
                        }`}
                      >
                        {group.category}
                      </button>
                    );
                  })}
                </div>
              </div>

              <ul
                role="tabpanel"
                aria-label={`${selectedGroup.category} coursework`}
                className="mt-5 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2"
              >
                {selectedGroup.courses.map((course) => (
                  <li
                    key={course}
                    className="flex items-start gap-3 text-base leading-relaxed text-white/80"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                    />
                    <span>{course}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
