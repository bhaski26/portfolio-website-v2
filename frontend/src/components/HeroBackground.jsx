import React, { useEffect, useRef } from "react";

/**
 * Animated, layered hero background:
 *  - Drifting particle/star field on a canvas
 *  - Mouse-following gradient orb (lime accent)
 *  - Slow ambient orb that breathes
 *  - Animated grid + scanline
 * Respects prefers-reduced-motion by rendering a single static frame.
 */
export default function HeroBackground() {
  const canvasRef = useRef(null);
  const orbRef = useRef(null);
  const target = useRef({ x: 0.5, y: 0.4 });
  const eased = useRef({ x: 0.5, y: 0.4 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let raf;
    let particles = [];
    let w = 0;
    let h = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const drawStatic = () => {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const alpha = 0.2 + p.z * 0.45;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * p.z, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(250, 250, 247, ${alpha})`;
        ctx.fill();
      }
    };

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.scale(dpr, dpr);

      const count = Math.min(120, Math.floor((w * h) / 15000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        z: Math.random() * 0.8 + 0.2,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
        r: Math.random() * 1.2 + 0.3,
        tw: Math.random() * Math.PI * 2,
      }));
      if (reducedMotion) drawStatic();
    };
    resize();

    const onResize = () => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      resize();
    };
    window.addEventListener("resize", onResize);

    if (reducedMotion) {
      if (orbRef.current) {
        orbRef.current.style.transform = `translate3d(${w * 0.5 - 300}px, ${h * 0.4 - 300}px, 0)`;
      }
      return () => {
        window.removeEventListener("resize", onResize);
      };
    }

    const onMove = (e) => {
      const rect = canvas.parentElement.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      target.current.x = (e.clientX - rect.left) / rect.width;
      target.current.y = (e.clientY - rect.top) / rect.height;
    };
    window.addEventListener("mousemove", onMove, { passive: true });

    let t0 = performance.now();
    const loop = (t) => {
      const dt = Math.min(40, t - t0);
      t0 = t;

      eased.current.x += (target.current.x - eased.current.x) * 0.04;
      eased.current.y += (target.current.y - eased.current.y) * 0.04;

      if (orbRef.current) {
        orbRef.current.style.transform = `translate3d(${eased.current.x * w - 300}px, ${eased.current.y * h - 300}px, 0)`;
      }

      ctx.clearRect(0, 0, w, h);

      const px = (eased.current.x - 0.5) * 30;
      const py = (eased.current.y - 0.5) * 30;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx * (dt / 16);
        p.y += p.vy * (dt / 16);
        p.tw += 0.02 + p.z * 0.02;
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10;
        if (p.y > h + 10) p.y = -10;

        const tw = (Math.sin(p.tw) + 1) / 2;
        const alpha = 0.15 + p.z * 0.55 * tw;
        const dx = p.x + px * p.z;
        const dy = p.y + py * p.z;

        ctx.beginPath();
        ctx.arc(dx, dy, p.r * p.z, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(250, 250, 247, ${alpha})`;
        ctx.fill();
      }

      ctx.lineWidth = 0.5;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 9000) {
            const alpha = (1 - d2 / 9000) * 0.08 * Math.min(a.z, b.z);
            ctx.strokeStyle = `rgba(201, 243, 29, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(a.x + px * a.z, a.y + py * a.z);
            ctx.lineTo(b.x + px * b.z, b.y + py * b.z);
            ctx.stroke();
          }
        }
      }

      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* Animated grid */}
      <div className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:80px_80px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_75%)]" />

      {/* Slow ambient breathing orb */}
      <div className="absolute left-[10%] top-[20%] h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(201,243,29,0.18),transparent_60%)] blur-3xl animate-breathe" />
      <div className="absolute right-[5%] bottom-[10%] h-[36rem] w-[36rem] translate-x-1/3 translate-y-1/3 rounded-full bg-[radial-gradient(circle,rgba(120,80,255,0.10),transparent_60%)] blur-3xl animate-breathe-slow" />

      {/* Mouse-following accent orb */}
      <div
        ref={orbRef}
        className="absolute h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(201,243,29,0.22),rgba(201,243,29,0.06)_40%,transparent_70%)] blur-2xl will-change-transform"
      />

      {/* Particle field */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.65)_85%)]" />

      {/* Faint scanline */}
      <div className="absolute inset-0 opacity-[0.04] [background:repeating-linear-gradient(0deg,#fff_0_1px,transparent_1px_3px)] mix-blend-overlay" />
    </div>
  );
}
