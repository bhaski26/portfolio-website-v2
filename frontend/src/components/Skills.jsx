import React from "react";
import { motion } from "framer-motion";
import { useReveal } from "../hooks/useReveal";
import { skills } from "../mock/mock";
import { SectionLabel } from "./About";

export default function Skills() {
  const [ref, visible] = useReveal();
  return (
    <section className="relative border-t border-white/10 py-28 md:py-40">
      <div ref={ref} className="mx-auto max-w-[1600px] px-6 md:px-10">
        <SectionLabel index="02" title="Toolkit" />

        <div className="mt-16 grid gap-x-10 gap-y-16 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="font-display text-4xl leading-tight tracking-tight md:text-6xl">
              A small, sharp
              <span style={{ fontFamily: "'Instrument Serif', serif" }} className="italic text-white/80"> toolkit.</span>
            </h2>
            <p className="mt-6 max-w-sm text-white/60">
              I keep my stack intentionally small — I'd rather know a few tools deeply than juggle many shallow ones.
            </p>
          </div>

          <div className="md:col-span-7 md:col-start-6">
            <ul className="divide-y divide-white/10 border-y border-white/10">
              {skills.map((s, i) => (
                <motion.li
                  key={s.group}
                  initial={{ opacity: 0, y: 20 }}
                  animate={visible ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * 0.08, duration: 0.7 }}
                  className="group grid grid-cols-12 items-baseline gap-4 py-6"
                >
                  <div className="col-span-4 font-mono text-[11px] uppercase tracking-[0.22em] text-white/50">
                    0{i + 1} — {s.group}
                  </div>
                  <div className="col-span-8 flex flex-wrap gap-x-5 gap-y-2 font-display text-xl tracking-tight md:text-2xl">
                    {s.items.map((item, j) => (
                      <span key={item} className="relative">
                        {item}
                        {j < s.items.length - 1 && <span className="ml-5 text-white/20">/</span>}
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
