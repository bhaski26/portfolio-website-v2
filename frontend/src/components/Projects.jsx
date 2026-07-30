import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../mock/mock";
import { SectionLabel } from "./About";

export default function Projects() {
  return (
    <section id="work" className="relative border-t border-white/10 py-28 md:py-40">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="flex items-end justify-between gap-6">
          <div>
            <SectionLabel index="03" title="Selected Work" />
            <h2 className="mt-8 font-display text-5xl leading-[0.95] tracking-tight md:text-8xl">
              Recent
              <span style={{ fontFamily: "'Instrument Serif', serif" }} className="italic text-white/80"> projects.</span>
            </h2>
          </div>
          <p className="hidden max-w-xs text-right text-sm text-white/50 md:block">
            A handful of work from the last two years — spanning AI, ML and systems.
          </p>
        </div>

        <div className="mt-20 space-y-24 md:mt-28 md:space-y-32">
          {projects.map((p, i) => (
            <ProjectRow key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectRow({ project, index }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.05]);
  const isOdd = index % 2 === 1;
  const hasLink = Boolean(project.href);

  const ImageWrap = hasLink ? "a" : "div";
  const wrapProps = hasLink
    ? {
        href: project.href,
        ...(project.external ? { target: "_blank", rel: "noreferrer" } : {}),
        "data-cursor": "view",
        "data-cursor-label": project.external ? "GitHub" : "View",
      }
    : {};

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-15% 0px" }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className="grid items-center gap-8 md:grid-cols-12 md:gap-10"
    >
      <ImageWrap
        {...wrapProps}
        className={`group relative col-span-12 block overflow-hidden rounded-xl bg-white/[0.02] md:col-span-7 md:row-start-1 ${
          isOdd ? "md:col-start-6" : "md:col-start-1"
        }`}
      >
        <div className="relative aspect-[4/3] overflow-hidden md:aspect-[16/11]">
          <motion.img
            src={project.image}
            alt={project.title}
            style={{ scale }}
            className="h-full w-full object-cover transition-[filter] duration-700 group-hover:[filter:grayscale(0%)] [filter:grayscale(60%)_brightness(0.85)]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          {/* Scroll-in mask wipe */}
          <motion.div
            initial={{ scaleY: 1 }}
            whileInView={{ scaleY: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
            style={{ originY: 1 }}
            className="pointer-events-none absolute inset-0 bg-black"
          />
          <div className="absolute left-5 top-5 flex flex-wrap gap-1.5">
            {project.tags.map((t) => (
              <span key={t} className="rounded-full border border-white/30 bg-black/40 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white backdrop-blur">
                {t}
              </span>
            ))}
          </div>
        </div>
      </ImageWrap>

      <motion.div
        style={{ y }}
        className={`col-span-12 md:col-span-4 md:row-start-1 ${
          isOdd ? "md:col-start-1" : "md:col-start-9"
        }`}
      >
        <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.22em] text-white/50">
          <span>{project.id}</span>
          <span className="h-px flex-1 bg-white/15" />
          <span>{project.year}</span>
        </div>
        <h3 className="mt-4 font-display text-4xl leading-tight tracking-tight md:text-5xl lg:text-6xl">
          {project.title}
        </h3>
        <p className="mt-4 text-white/60">
          {project.summary}
        </p>
        <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-5 font-mono text-[11px] uppercase tracking-[0.22em] text-white/50">
          <div>
            <div className="text-white/30">Client</div>
            <div className="mt-1 text-white/80">{project.client}</div>
          </div>
          <div>
            <div className="text-white/30">Role</div>
            <div className="mt-1 text-white/80">{project.role}</div>
          </div>
        </div>
        {hasLink ? (
          <a
            href={project.href}
            {...(project.external ? { target: "_blank", rel: "noreferrer" } : {})}
            data-cursor="hover"
            className="mt-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-white transition-colors hover:text-[var(--accent)]"
          >
            View on GitHub <ArrowUpRight className="h-4 w-4" />
          </a>
        ) : (
          <span className="mt-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-white/40">
            Coursework — not public
          </span>
        )}
      </motion.div>
    </motion.article>
  );
}
