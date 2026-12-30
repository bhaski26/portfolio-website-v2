import React, { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { personal, stats } from "../data/portfolioData";
import { useTime } from "../hooks/useReveal";
import HeroBackground from "./HeroBackground";
import { Counter } from "./AnimatedText";

const LETTERS = personal.firstName.split("");
const LETTERS2 = personal.lastName.split("");

export default function Hero() {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], prefersReduced ? [1, 1] : [1, 0]);
  const time = useTime(personal.timezone);

  return (
    <section
      ref={ref}
      id="top"
      className="relative isolate min-h-screen overflow-hidden pb-20 pt-32 md:pb-24 md:pt-44"
    >
      {/* Animated background */}
      <HeroBackground />

      <motion.div style={{ y, opacity }} className="mx-auto max-w-[1600px] px-5 md:px-10">
        {/* Top meta line */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.22em] text-white/60 md:mb-16">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
            <span>{personal.status}</span>
          </div>
          <div className="hidden items-center gap-6 md:flex">
            <span>{personal.location}</span>
            <span aria-hidden="true">·</span>
            <span>Local — {time}</span>
          </div>
        </div>

        {/* Massive type — accessible coherent heading text with decorative split-letter animation */}
        <h1
          aria-label={personal.name}
          className="font-display text-[clamp(3.25rem,14.5vw,18rem)] font-medium leading-[0.85] tracking-[-0.04em]"
        >
          <span className="sr-only">{personal.name}</span>
          <span aria-hidden="true" className="block overflow-hidden">
            <motion.span
              initial={prefersReduced ? false : { y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
              className="flex"
            >
              {LETTERS.map((l, i) => (
                <motion.span
                  key={i}
                  initial={prefersReduced ? false : { y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.08 + i * 0.035, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block"
                >
                  {l}
                </motion.span>
              ))}
            </motion.span>
          </span>
          <span aria-hidden="true" className="block overflow-hidden">
            <motion.span
              initial={prefersReduced ? false : { y: "110%" }}
              animate={{ y: 0 }}
              transition={{ delay: 0.2, duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
              className="flex italic text-white/90"
              style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic" }}
            >
              {LETTERS2.map((l, i) => (
                <motion.span
                  key={i}
                  initial={prefersReduced ? false : { y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.3 + i * 0.035, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block"
                >
                  {l}
                </motion.span>
              ))}
            </motion.span>
          </span>
        </h1>

        {/* Sub line */}
        <div className="mt-12 grid gap-8 md:mt-16 md:grid-cols-12">
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.75 }}
            className="max-w-xl text-balance text-base leading-relaxed text-white/75 md:col-span-6 md:col-start-1 md:text-lg"
          >
            {personal.bio}
          </motion.p>
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.75 }}
            className="flex flex-wrap items-end justify-start gap-3 md:col-span-5 md:col-start-8 md:justify-end"
          >
            <a
              href="#work"
              data-cursor="hover"
              className="group inline-flex items-center gap-3 rounded-full border border-white/15 px-6 py-3 font-mono text-xs uppercase tracking-[0.2em] text-white transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <span>Selected work</span>
              <ArrowDown aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href="https://f1-rsai.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="hover"
              className="group inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/40 bg-[var(--accent)]/10 px-5 py-3 font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-black"
            >
              <span>F1-RSAI Studio</span>
              <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </motion.div>
        </div>

        {/* Stats strip */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.95, duration: 0.85 }}
          className="mt-16 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-white/10 pt-10 md:mt-28 md:grid-cols-4"
        >
          {stats.map((s) => (
            <div key={s.label}>
              <div className="font-display text-3xl tracking-tight sm:text-4xl md:text-5xl">
                <Counter value={s.value} />
              </div>
              <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-white/60">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll cue — separated cleanly below stats */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.3em] text-white/45"
      >
        <motion.span
          animate={prefersReduced ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="inline-block"
        >
          Scroll ↓
        </motion.span>
      </div>
    </section>
  );
}
