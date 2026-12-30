import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

/**
 * SplitText — reveals text word-by-word with a mask + rise animation.
 * Preserves coherent screen-reader text via sr-only / aria-hidden and honours reduced motion.
 */
export function SplitText({
  text,
  className = "",
  delay = 0,
  stagger = 0.03,
  once = true,
  as: Tag = "p",
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once, margin: "-10% 0px" });
  const prefersReduced = useReducedMotion();
  const content = String(text);

  if (prefersReduced) {
    return (
      <Tag ref={ref} className={className}>
        {content}
      </Tag>
    );
  }

  const words = content.split(" ");
  return (
    <Tag ref={ref} className={className} aria-label={content}>
      <span className="sr-only">{content}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <span key={i} className="inline-flex overflow-hidden align-bottom">
            <motion.span
              initial={{ y: "110%" }}
              animate={inView ? { y: 0 } : { y: "110%" }}
              transition={{ delay: delay + i * stagger, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block"
            >
              {w}
            </motion.span>
            {i < words.length - 1 && <span>&nbsp;</span>}
          </span>
        ))}
      </span>
    </Tag>
  );
}

/**
 * Counter — animates a number up when scrolled into view.
 * Supports integer, decimal, comma-grouped, and suffixed values (e.g. "06", "1,250", "300+").
 */
export function Counter({ value, duration = 1400, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const prefersReduced = useReducedMotion();
  const str = String(value);
  const [display, setDisplay] = useState(prefersReduced ? str : "0");

  useEffect(() => {
    if (prefersReduced) {
      setDisplay(str);
      return;
    }
    if (!inView) return;

    const match = str.match(/^([\d,]+\.?\d*)(.*)$/);
    if (!match) {
      setDisplay(str);
      return;
    }

    const rawNumeric = match[1];
    const hasCommas = rawNumeric.includes(",");
    const normalized = rawNumeric.replace(/,/g, "");
    const targetNum = parseFloat(normalized);
    const suffix = match[2] || "";
    const isFloat = normalized.includes(".");
    const decimals = isFloat ? normalized.split(".")[1].length : 0;
    const padLen = !isFloat && !hasCommas ? normalized.length : 0;

    const start = performance.now();
    let raf;
    const tick = (t) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const cur = targetNum * eased;
      let out;
      if (isFloat) {
        out = cur.toFixed(decimals);
      } else if (hasCommas) {
        out = Math.round(cur).toLocaleString("en-US");
      } else {
        out = String(Math.round(cur)).padStart(padLen, "0");
      }
      setDisplay(out + suffix);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, str, duration, prefersReduced]);

  return (
    <span ref={ref} className={className} aria-label={str}>
      <span aria-hidden="true">{display}</span>
      <span className="sr-only">{str}</span>
    </span>
  );
}

/**
 * MaskReveal — wraps children with a scroll-triggered mask wipe.
 */
export function MaskReveal({ children, className = "", delay = 0, direction = "up" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: direction === "up" ? "40%" : "-40%", opacity: 0 }}
        animate={inView ? { y: 0, opacity: 1 } : {}}
        transition={{ delay, duration: 1, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
      <motion.div
        initial={{ scaleY: 1 }}
        animate={inView ? { scaleY: 0 } : {}}
        transition={{ delay: delay + 0.1, duration: 1, ease: [0.76, 0, 0.24, 1] }}
        style={{ originY: direction === "up" ? 1 : 0 }}
        className="pointer-events-none absolute inset-0 bg-black"
      />
    </div>
  );
}
