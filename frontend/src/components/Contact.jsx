import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Copy, Check, Mail } from "lucide-react";
import { personal } from "../data/portfolioData";
import { useReveal } from "../hooks/useReveal";
import { SectionLabel } from "./About";
import { useToast } from "../hooks/use-toast";
import {
  validateContactForm,
  buildMailtoUrl,
  buildClipboardDraft,
} from "../lib/contactMailto";

export default function Contact({ onOpenMailto }) {
  const [ref, visible] = useReveal();
  const prefersReduced = useReducedMotion();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [draftState, setDraftState] = useState(null);
  const { toast } = useToast();

  const copyText = async (text, onSuccess, fallbackTitle) => {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        await navigator.clipboard.writeText(text);
        onSuccess();
        return true;
      }
    } catch {
      // Clipboard API may be unavailable or denied; show honest fallback message.
    }
    toast({
      title: fallbackTitle || "Clipboard unavailable",
      description: `You can reach me directly at ${personal.email}.`,
    });
    return false;
  };

  const copyEmail = async () => {
    await copyText(
      personal.email,
      () => {
        setCopiedEmail(true);
        setTimeout(() => setCopiedEmail(false), 1800);
      },
      "Could not copy email automatically"
    );
  };

  const copyDraft = async () => {
    if (!draftState) return;
    const ok = await copyText(
      draftState.clipboardText,
      () => {
        setCopiedDraft(true);
        setTimeout(() => setCopiedDraft(false), 2000);
      },
      "Could not copy draft automatically"
    );
    if (ok) {
      toast({
        title: "Email draft copied",
        description: `Paste it into your email client and send to ${personal.email}.`,
      });
    }
  };

  const handleFieldChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const submit = (e) => {
    e.preventDefault();
    const result = validateContactForm(form);
    if (!result.valid) {
      setErrors(result.errors);
      setDraftState(null);
      toast({
        title: "Please check the required fields",
        description: Object.values(result.errors)[0],
      });
      return;
    }

    setErrors({});
    const mailtoUrl = buildMailtoUrl(personal.email, result.sanitized);
    const clipboardText = buildClipboardDraft(personal.email, result.sanitized);

    setDraftState({ mailtoUrl, clipboardText });
    setCopiedDraft(false);

    if (typeof onOpenMailto === "function") {
      onOpenMailto(mailtoUrl);
    } else if (typeof window !== "undefined") {
      window.location.href = mailtoUrl;
    }

    toast({
      title: "Email draft prepared",
      description:
        "Your default email app should open with this draft. No message is sent until you send it there—or copy the draft below.",
    });
  };

  return (
    <section ref={ref} id="contact" className="relative border-t border-white/10 py-24 md:py-40">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <SectionLabel index="06" title="Contact" />

        <div className="mt-12 grid gap-16 md:grid-cols-12 md:gap-12">
          <div className="min-w-0 md:col-span-7">
            <motion.h2
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              animate={visible || prefersReduced ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="font-display text-5xl leading-[0.95] tracking-tight sm:text-6xl lg:text-[7.5rem]"
            >
              Let&apos;s build
              <span
                style={{ fontFamily: "'Instrument Serif', serif" }}
                className="italic text-white/80"
              >
                {" "}
                something
              </span>
              <br />
              meaningful.
            </motion.h2>
            <p className="mt-8 max-w-md text-white/65">
              Open to software engineering roles, AI/ML and simulation collaborations, and technical discussions. Write directly or prepare an email draft below.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={copyEmail}
                data-cursor="hover"
                className="group inline-flex max-w-full items-center gap-2.5 rounded-full bg-white px-4 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-black transition-colors hover:bg-[var(--accent)] sm:gap-3 sm:px-6 sm:text-xs sm:tracking-[0.2em]"
              >
                {copiedEmail ? (
                  <Check aria-hidden="true" className="h-4 w-4 shrink-0" />
                ) : (
                  <Copy aria-hidden="true" className="h-4 w-4 shrink-0" />
                )}
                <span className="break-all sm:break-normal">
                  {copiedEmail ? "Email copied" : personal.email}
                </span>
              </button>
              <a
                href={`mailto:${personal.email}`}
                data-cursor="hover"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 font-mono text-xs uppercase tracking-[0.18em] text-white transition-colors hover:border-white"
              >
                Direct email <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>

            <ul className="mt-12 grid grid-cols-2 gap-2 md:max-w-md">
              {personal.socials.map((s) => {
                const isDirectScheme = s.url.startsWith("mailto:");
                return (
                  <li key={s.label}>
                    <a
                      href={s.url}
                      {...(isDirectScheme
                        ? {}
                        : { target: "_blank", rel: "noopener noreferrer" })}
                      data-cursor="hover"
                      className="group flex items-center justify-between rounded-lg border border-white/10 px-4 py-3 font-mono text-xs uppercase tracking-[0.18em] text-white/75 transition-colors hover:border-white/40 hover:text-white"
                    >
                      {s.label}
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-3.5 w-3.5 opacity-55 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <form
            onSubmit={submit}
            noValidate
            aria-label="Prepare an email draft to Bhaskar A Gowda"
            className="space-y-5 self-start rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-7 md:col-span-5 lg:col-span-4 lg:col-start-9"
          >
            <Field
              id="contact-name"
              label="Name (optional)"
              name="name"
              autoComplete="name"
              value={form.name}
              onChange={(v) => handleFieldChange("name", v)}
              placeholder="Your name"
            />
            <Field
              id="contact-email"
              label="Email *"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={form.email}
              error={errors.email}
              onChange={(v) => handleFieldChange("email", v)}
              placeholder="you@domain.com"
            />
            <div>
              <label
                htmlFor="contact-message"
                className="mb-2 block font-mono text-[10px] uppercase tracking-[0.22em] text-white/60"
              >
                Message *
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                value={form.message}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "contact-message-error" : undefined}
                onChange={(e) => handleFieldChange("message", e.target.value)}
                placeholder="Share details about an engineering role, research collaboration, or technical project..."
                className={`w-full resize-none rounded-md border bg-black/30 px-3 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[var(--accent)] focus:outline-none ${
                  errors.message ? "border-red-400/80" : "border-white/10"
                }`}
              />
              {errors.message && (
                <p
                  id="contact-message-error"
                  role="alert"
                  className="mt-1.5 font-mono text-[11px] text-red-300"
                >
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              data-cursor="hover"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 font-mono text-xs uppercase tracking-[0.2em] text-black transition-colors hover:bg-white"
            >
              Open email draft{" "}
              <Mail
                aria-hidden="true"
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              />
            </button>

            <p className="font-mono text-[10px] leading-relaxed tracking-[0.06em] text-white/45">
              Opens your default email application with a pre-filled draft to{" "}
              {personal.email}. Nothing is stored in browser storage.
            </p>

            {draftState && (
              <div
                role="status"
                aria-live="polite"
                className="space-y-3 rounded-xl border border-[var(--accent)]/35 bg-black/50 p-4 text-xs text-white/80"
              >
                <p className="leading-relaxed">
                  Your email draft has been prepared for{" "}
                  <span className="text-white">{personal.email}</span>. Sending is
                  completed inside your email client—nothing has been transmitted
                  automatically.
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={copyDraft}
                    data-cursor="hover"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-white transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    {copiedDraft ? (
                      <Check aria-hidden="true" className="h-3.5 w-3.5" />
                    ) : (
                      <Copy aria-hidden="true" className="h-3.5 w-3.5" />
                    )}
                    {copiedDraft ? "Draft copied" : "Copy draft fallback"}
                  </button>
                  <a
                    href={draftState.mailtoUrl}
                    data-cursor="hover"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-white/75 transition-colors hover:border-white hover:text-white"
                  >
                    Open mail app <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
  autoComplete,
  error,
}) {
  const errorId = `${id}-error`;
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block font-mono text-[10px] uppercase tracking-[0.22em] text-white/60"
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        name={name}
        required={required}
        autoComplete={autoComplete}
        value={value}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full rounded-md border bg-black/30 px-3 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[var(--accent)] focus:outline-none ${
          error ? "border-red-400/80" : "border-white/10"
        }`}
      />
      {error && (
        <p id={errorId} role="alert" className="mt-1.5 font-mono text-[11px] text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}
