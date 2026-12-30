import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown, ChevronUp, ExternalLink } from "lucide-react";
import { projects, projectCategories } from "../data/portfolioData";
import { SectionLabel } from "./About";

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="work" className="relative border-t border-white/10 py-24 md:py-40">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionLabel index="03" title="Selected Work" />
            <h2 className="mt-8 font-display text-5xl leading-[0.95] tracking-tight md:text-8xl">
              Featured
              <span
                style={{ fontFamily: "'Instrument Serif', serif" }}
                className="italic text-white/80"
              >
                {" "}
                projects.
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-white/60 md:text-right">
            Eight verified engineering projects spanning Formula 1 race strategy simulation, explainable medical AI, RAG assistants, and full-stack software systems.
          </p>
        </div>

        {/* Category filter pills matching existing mono pill grammar */}
        <div
          role="group"
          aria-label="Filter projects by discipline"
          className="mt-10 flex flex-wrap gap-2.5"
        >
          {projectCategories.map((cat) => {
            const count =
              cat.id === "all"
                ? projects.length
                : projects.filter((p) => p.category === cat.id).length;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                aria-pressed={isActive}
                data-cursor="hover"
                className={`rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors ${
                  isActive
                    ? "border-[var(--accent)] bg-[var(--accent)] text-black"
                    : "border-white/15 bg-white/[0.02] text-white/70 hover:border-white/40 hover:text-white"
                }`}
              >
                {cat.label} ({count})
              </button>
            );
          })}
        </div>

        <div className="mt-16 space-y-24 md:mt-24 md:space-y-32">
          {filteredProjects.map((p, i) => (
            <ProjectRow key={p.slug || p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectRow({ project, index }) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();
  const [expanded, setExpanded] = useState(project.featured === "flagship");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [45, -45]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], prefersReduced ? [1, 1, 1] : [1.08, 1, 1.04]);
  const isOdd = index % 2 === 1;
  const primaryHref = project.liveUrl || project.href;
  const hasPrimaryLink = Boolean(primaryHref);

  const ImageWrap = hasPrimaryLink ? "a" : "div";
  const wrapProps = hasPrimaryLink
    ? {
        href: primaryHref,
        target: "_blank",
        rel: "noopener noreferrer",
        "aria-label": `${project.title} — open ${project.liveUrl ? "live preview" : "GitHub repository"}`,
        "data-cursor": "view",
        "data-cursor-label": project.liveUrl ? "Live" : "GitHub",
      }
    : {};

  const detailsId = `project-details-${project.slug || project.id}`;

  return (
    <motion.article
      ref={ref}
      id={project.slug ? `project-${project.slug}` : undefined}
      initial={prefersReduced ? false : { opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-12% 0px" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className={`grid grid-cols-1 items-start gap-8 md:grid-cols-12 md:gap-10 ${
        expanded ? "md:items-start" : "md:items-center"
      } ${
        project.featured === "flagship"
          ? "rounded-2xl border border-[var(--accent)]/25 bg-white/[0.015] p-5 sm:p-8"
          : ""
      }`}
    >
      <ImageWrap
        {...wrapProps}
        className={`group relative block overflow-hidden rounded-xl border border-white/10 bg-white/[0.02] md:col-span-7 md:row-start-1 ${
          expanded ? "md:sticky md:top-28" : ""
        } ${isOdd ? "md:col-start-6" : "md:col-start-1"}`}
      >
        <div className="relative aspect-[4/3] overflow-hidden md:aspect-[16/11]">
          <motion.img
            src={project.image}
            alt={project.imageAlt || project.title}
            loading={index === 0 ? "eager" : "lazy"}
            decoding="async"
            style={{ scale }}
            className="h-full w-full object-cover transition-[filter] duration-700 group-hover:[filter:grayscale(0%)] [filter:grayscale(45%)_brightness(0.9)]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
          {/* Scroll-in mask wipe */}
          {!prefersReduced && (
            <motion.div
              aria-hidden="true"
              initial={{ scaleY: 1 }}
              whileInView={{ scaleY: 0 }}
              viewport={{ once: true, margin: "-8% 0px" }}
              transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
              style={{ originY: 1 }}
              className="pointer-events-none absolute inset-0 bg-black"
            />
          )}
          <div className="absolute left-4 top-4 flex flex-wrap gap-1.5 sm:left-5 sm:top-5">
            {project.tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/30 bg-black/55 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white backdrop-blur"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </ImageWrap>

      <motion.div
        style={{ y }}
        className={`min-w-0 md:col-span-5 md:row-start-1 ${
          isOdd ? "md:col-start-1" : "md:col-start-8"
        }`}
      >
        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-white/55">
          <span>{project.id}</span>
          <span aria-hidden="true" className="h-px flex-1 bg-white/15" />
          {project.badge && (
            <span className="rounded-full border border-[var(--accent)]/45 bg-[var(--accent)]/10 px-2.5 py-0.5 text-[10px] tracking-[0.16em] text-[var(--accent)]">
              {project.badge}
            </span>
          )}
          <span>{project.year}</span>
        </div>

        <h3 className="mt-4 break-words font-display text-3xl leading-tight tracking-tight sm:text-4xl lg:text-5xl">
          {project.title}
        </h3>
        {project.subtitle && (
          <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.16em] text-white/55">
            {project.subtitle}
          </p>
        )}

        <p className="mt-4 text-sm leading-relaxed text-white/70 sm:text-base">
          {project.summary}
        </p>

        {/* Flagship quick verification strip */}
        {project.featured === "flagship" && (
          <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-white/10 bg-black/40 p-4 font-mono text-[11px]">
            <div>
              <div className="uppercase tracking-[0.16em] text-white/45">Python Suite</div>
              <div className="mt-1 text-base font-medium text-[var(--accent)]">8,271 passed</div>
            </div>
            <div>
              <div className="uppercase tracking-[0.16em] text-white/45">Milestone</div>
              <div className="mt-1 text-base font-medium text-white">Phase 11 · v1.0.0</div>
            </div>
          </div>
        )}

        <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-white/55">
          <div className="min-w-0">
            <div className="text-white/35">Context</div>
            <div className="mt-1 break-words text-white/85">{project.client}</div>
          </div>
          <div className="min-w-0">
            <div className="text-white/35">Role</div>
            <div className="mt-1 break-words text-white/85">{project.role}</div>
          </div>
        </div>

        {/* Action links */}
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="hover"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] text-black transition-colors hover:bg-white"
            >
              Live preview <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
            </a>
          )}
          {project.href ? (
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="hover"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-white transition-colors hover:text-[var(--accent)]"
            >
              View on GitHub <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-white/45">
              Coursework — repository private
            </span>
          )}
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            aria-controls={detailsId}
            data-cursor="hover"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-white/60 transition-colors hover:text-white"
          >
            {expanded ? "Hide technical details" : "Technical details"}
            {expanded ? (
              <ChevronUp aria-hidden="true" className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown aria-hidden="true" className="h-3.5 w-3.5" />
            )}
          </button>
        </div>

        {/* Expandable verified technical dossier */}
        {expanded && (
          <div
            id={detailsId}
            className="mt-6 space-y-4 rounded-xl border border-white/10 bg-white/[0.02] p-5 text-sm leading-relaxed text-white/75"
          >
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                Status
              </div>
              <p className="mt-1 text-white/85">{project.status}</p>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                Problem &amp; Technical Approach
              </div>
              <p className="mt-1">{project.problem}</p>
              <p className="mt-2">{project.approach}</p>
            </div>
            {project.capabilities && project.capabilities.length > 0 && (
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                  Verified Capabilities
                </div>
                <ul className="mt-2 space-y-1.5">
                  {project.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                Engineering Contribution &amp; Verification
              </div>
              <p className="mt-1">{project.contribution}</p>
              <p className="mt-1.5 text-white/85">{project.verification}</p>
            </div>
            {project.limitations && (
              <div className="border-t border-white/10 pt-3">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                  Scope, Limitations &amp; Disclaimer
                </div>
                <p className="mt-1 text-xs leading-relaxed text-white/60">
                  {project.limitations}
                </p>
              </div>
            )}
          </div>
        )}
      </motion.div>
    </motion.article>
  );
}
