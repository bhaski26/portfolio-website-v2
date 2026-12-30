import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { personal } from "../data/portfolioData";

export default function PageLoader() {
  const prefersReduced = useReducedMotion();
  const [count, setCount] = useState(prefersReduced ? 100 : 0);
  const [done, setDone] = useState(Boolean(prefersReduced));

  useEffect(() => {
    if (prefersReduced) {
      setDone(true);
      document.documentElement.style.overflow = "";
      return;
    }

    let raf;
    let finishTimer;
    const start = performance.now();
    const duration = 900;
    const tick = (t) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        finishTimer = setTimeout(() => setDone(true), 150);
      }
    };
    raf = requestAnimationFrame(tick);
    document.documentElement.style.overflow = "hidden";
    return () => {
      cancelAnimationFrame(raf);
      if (finishTimer) clearTimeout(finishTimer);
      document.documentElement.style.overflow = "";
    };
  }, [prefersReduced]);

  useEffect(() => {
    if (done) document.documentElement.style.overflow = "";
  }, [done]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 1 }}
          className="fixed inset-0 z-[9998] flex"
        >
          {/* Top half */}
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="absolute left-0 right-0 top-0 h-1/2 bg-black"
          />
          {/* Bottom half */}
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="absolute left-0 right-0 bottom-0 h-1/2 bg-black"
          />

          {/* Center brand */}
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="relative z-10 flex w-full items-center justify-between px-6 md:px-10"
          >
            <div className="flex items-center gap-3">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
              </span>
              <span className="font-display text-lg tracking-tight">
                {personal.firstName}
                <span className="text-white/40">/</span>
                {personal.lastName}
              </span>
            </div>
            <div className="font-display text-4xl tabular-nums tracking-tight md:text-6xl">
              {String(count).padStart(3, "0")}
              <span className="text-white/30">%</span>
            </div>
          </motion.div>

          {/* Progress line */}
          <motion.div
            initial={{ scaleX: 0, originX: 0 }}
            animate={{ scaleX: count / 100 }}
            transition={{ ease: "linear", duration: 0.05 }}
            className="absolute bottom-0 left-0 h-px w-full origin-left bg-[var(--accent)]"
            style={{ transform: `scaleX(${count / 100})` }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
