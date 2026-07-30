import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

/**
 * SplitText — reveals text word-by-word with a mask + rise animation.
 * `once` ensures it only plays the first time it enters the viewport.
 */
export function SplitText({ text, className = "", delay = 0, stagger = 0.03, once = true, as: Tag = "p" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once, margin: "-15% 0px" });
  const words = String(text).split(" ");
  return (
    <Tag ref={ref} className={className}>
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
    </Tag>
  );
}

/**
 * Counter — animates a number up when scrolled into view.
 * Supports numeric values and strings with suffix (e.g. "300+", "04", "8.03").
 */
export function Counter({ value, duration = 1600, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (!inView) return;
    const str = String(value);
    // parse leading number + suffix
    const match = str.match(/^(\d+\.?\d*)(\D*)$/);
    if (!match) {
      setDisplay(str);
      return;
    }
    const targetNum = parseFloat(match[1]);
    const suffix = match[2] || "";
    const isFloat = match[1].includes(".");
    const decimals = isFloat ? match[1].split(".")[1].length : 0;
    const padLen = !isFloat ? match[1].length : 0;

    const start = performance.now();
    let raf;
    const tick = (t) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const cur = targetNum * eased;
      let out;
      if (isFloat) out = cur.toFixed(decimals);
      else out = String(Math.round(cur)).padStart(padLen, "0");
      setDisplay(out + suffix);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, duration]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}

/**
 * MaskReveal — wraps children with a scroll-triggered mask wipe.
 */
export function MaskReveal({ children, className = "", delay = 0, direction = "up" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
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
