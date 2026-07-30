import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Copy, Check } from "lucide-react";
import { personal } from "../mock/mock";
import { useReveal } from "../hooks/useReveal";
import { SectionLabel } from "./About";
import { useToast } from "../hooks/use-toast";

export default function Contact() {
  const [ref, visible] = useReveal();
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const { toast } = useToast();

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {}
  };

  const submit = (e) => {
    e.preventDefault();
    if (!form.email || !form.message) {
      toast({ title: "A couple of fields are missing", description: "Please fill in email and message." });
      return;
    }
    // Mock submit — stored locally for now
    const inbox = JSON.parse(localStorage.getItem("kai_inbox") || "[]");
    inbox.push({ ...form, at: new Date().toISOString() });
    localStorage.setItem("kai_inbox", JSON.stringify(inbox));
    toast({ title: "Message received", description: "Thanks — I'll get back to you within 48h." });
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section ref={ref} id="contact" className="relative border-t border-white/10 py-28 md:py-40">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <SectionLabel index="06" title="Contact" />

        <div className="mt-12 grid gap-16 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-7">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9 }}
              className="font-display text-5xl leading-[0.95] tracking-tight md:text-[8rem]"
            >
              Have a
              <span style={{ fontFamily: "'Instrument Serif', serif" }} className="italic text-white/80"> project</span>
              <br />
              in mind?
            </motion.h2>
            <p className="mt-8 max-w-md text-white/60">
              I'm open to internships, research collaborations and side-project ideas. Drop a note — I usually reply within 48 hours.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <button
                onClick={copyEmail}
                data-cursor="hover"
                className="group inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 font-mono text-xs uppercase tracking-[0.2em] text-black transition-colors hover:bg-[var(--accent)]"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied ? "Copied" : personal.email}
              </button>
              <a
                href={`mailto:${personal.email}`}
                data-cursor="hover"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 font-mono text-xs uppercase tracking-[0.2em] text-white transition-colors hover:border-white"
              >
                Send email <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <ul className="mt-12 grid grid-cols-2 gap-2 md:max-w-md">
              {personal.socials.map((s) => {
                const isInternal = s.url.startsWith("mailto:") || s.url.startsWith("tel:");
                return (
                  <li key={s.label}>
                    <a
                      href={s.url}
                      {...(isInternal ? {} : { target: "_blank", rel: "noreferrer" })}
                      data-cursor="hover"
                      className="group flex items-center justify-between rounded-lg border border-white/10 px-4 py-3 font-mono text-xs uppercase tracking-[0.18em] text-white/70 transition-colors hover:border-white/40 hover:text-white"
                    >
                      {s.label}
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <form onSubmit={submit} className="md:col-span-4 md:col-start-9 space-y-5 self-start rounded-2xl border border-white/10 bg-white/[0.02] p-7">
            <Field label="Name" name="name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} placeholder="Your name" />
            <Field label="Email" name="email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} placeholder="you@studio.com" />
            <div>
              <label className="mb-2 block font-mono text-[10px] uppercase tracking-[0.22em] text-white/50">Message</label>
              <textarea
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your project, timeline, budget..."
                className="w-full resize-none rounded-md border border-white/10 bg-black/30 px-3 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-[var(--accent)] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              data-cursor="hover"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 font-mono text-xs uppercase tracking-[0.22em] text-black transition-colors hover:bg-white"
            >
              Send message <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, value, onChange, placeholder, type = "text" }) {
  return (
    <div>
      <label className="mb-2 block font-mono text-[10px] uppercase tracking-[0.22em] text-white/50">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-md border border-white/10 bg-black/30 px-3 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-[var(--accent)] focus:outline-none"
      />
    </div>
  );
}
