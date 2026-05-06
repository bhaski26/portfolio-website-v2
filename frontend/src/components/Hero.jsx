import React, { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { personal, stats } from "../mock/mock";
import { useTime } from "../hooks/useReveal";

const LETTERS = personal.firstName.split("");
const LETTERS2 = personal.lastName.split("");

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const time = useTime(personal.timezone);

  return (
    <section ref={ref} id="top" className="relative isolate overflow-hidden pt-36 md:pt-44">
      {/* grain + grid backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:80px_80px]" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(201,243,29,0.08),transparent_60%)]" />

      <motion.div style={{ y, opacity }} className="mx-auto max-w-[1600px] px-6 md:px-10">
        {/* Top meta line */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.22em] text-white/50 md:mb-16">
          <div className="flex items-center gap-3">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            {personal.status}
          </div>
          <div className="hidden items-center gap-6 md:flex">
            <span>{personal.location}</span>
            <span>·</span>
            <span>Local — {time}</span>
          </div>
        </div>

        {/* Massive type */}
        <h1 className="font-display text-[clamp(4.5rem,15vw,18rem)] font-medium leading-[0.85] tracking-[-0.04em]">
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="flex"
            >
              {LETTERS.map((l, i) => (
                <motion.span
                  key={i}
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.1 + i * 0.04, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block"
                >
                  {l}
                </motion.span>
              ))}
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ delay: 0.25, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="flex italic text-white/90"
              style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic" }}
            >
              {LETTERS2.map((l, i) => (
                <motion.span
                  key={i}
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.35 + i * 0.04, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block"
                >
                  {l}
                </motion.span>
              ))}
            </motion.span>
          </span>
        </h1>

        {/* Sub line */}
        <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-12">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="md:col-span-5 md:col-start-1 max-w-md text-balance text-base text-white/70 md:text-lg"
          >
            {personal.bio}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05, duration: 0.8 }}
            className="md:col-span-4 md:col-start-9 flex items-end justify-end"
          >
            <a
              href="#work"
              data-cursor="hover"
              className="group inline-flex items-center gap-3 rounded-full border border-white/15 px-6 py-3 font-mono text-xs uppercase tracking-[0.2em] text-white transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <span>Selected work</span>
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </a>
          </motion.div>
        </div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="mt-24 grid grid-cols-2 gap-y-8 border-t border-white/10 pt-10 md:mt-32 md:grid-cols-4"
        >
          {stats.map((s) => (
            <div key={s.label}>
              <div className="font-display text-4xl tracking-tight md:text-5xl">{s.value}</div>
              <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-white/50">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="inline-block"
        >
          Scroll ↓
        </motion.span>
      </div>
    </section>
  );
}
