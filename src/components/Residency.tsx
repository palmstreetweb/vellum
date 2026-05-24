"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { content } from "@/lib/content";
import ThemedSelect from "./ThemedSelect";

export default function Residency() {
  const reduce = useReducedMotion();
  const { section, heading, intro, benefits, options } = content.residency;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [cycle, setCycle] = useState(options[0]?.value ?? "");
  const [project, setProject] = useState("");
  const [errors, setErrors] = useState<{ [k: string]: string }>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next: { [k: string]: string } = {};
    if (!name.trim()) next.name = "Please tell us your name.";
    if (!email.trim()) next.email = "We need an email to reply to.";
    else if (!/^\S+@\S+\.\S+$/.test(email)) next.email = "That email looks off — try again.";
    if (!cycle) next.cycle = "Choose a residency cycle.";
    if (project.trim().length < 20)
      next.project = "Tell us a little more — at least a few sentences.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  return (
    <section id="residency" className="relative py-24 md:py-40 border-t border-rule">
      <div className="max-w-[1320px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-12 gap-6 md:gap-10">
          <div className="col-span-12 lg:col-span-5">
            <div className="flex md:flex-col gap-4 mb-8">
              <span className="mono text-[0.78rem] tracking-[0.22em] text-accent">{section}</span>
              <span className="label hidden md:block">Residency</span>
            </div>
            <motion.h2
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="display text-[clamp(2.4rem,6vw,4.6rem)] text-ink mb-6"
            >
              {heading.split(" ").map((w, i) =>
                w === "residency." ? (
                  <span key={i} className="serif-italic text-accent">
                    {w}
                  </span>
                ) : (
                  <span key={i}>{w} </span>
                )
              )}
            </motion.h2>
            <p className="font-serif text-[1.08rem] leading-[1.65] text-ink/85 max-w-[44ch] mb-10">
              {intro}
            </p>
            <ul className="space-y-4">
              {benefits.map((b, i) => (
                <li key={i} className="flex gap-4 items-baseline">
                  <span aria-hidden className="mono text-[0.72rem] text-accent">
                    0{i + 1}
                  </span>
                  <span className="font-serif text-[1rem] leading-[1.55] text-ink/85">{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-12 lg:col-span-7">
            <div className="lg:pl-12 lg:border-l lg:border-rule">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={reduce ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="py-16 text-center max-w-md mx-auto"
                  >
                    <span aria-hidden className="font-serif italic text-accent text-[5rem] block leading-none">
                      ✎
                    </span>
                    <h3 className="display text-[2.2rem] text-ink mt-6">Application received.</h3>
                    <p className="font-serif text-[1rem] leading-[1.6] text-ink/80 mt-4">
                      Thank you, {name.split(" ")[0]}. The reading committee will reply by post and email within sixty days. Until then, a complete catalogue is on its way to the address you'll receive in the confirmation.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName("");
                        setEmail("");
                        setProject("");
                        setErrors({});
                      }}
                      className="mt-8 font-serif italic text-accent border-b border-accent/40 hover:border-accent pb-px"
                    >
                      Send another application →
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={onSubmit}
                    initial={reduce ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    noValidate
                    className="space-y-8"
                    aria-label="Residency application"
                  >
                    <div>
                      <label htmlFor="r-name" className="label block mb-2">
                        Your name
                      </label>
                      <input
                        id="r-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? "r-name-err" : undefined}
                        className="w-full bg-transparent border-0 border-b border-ink/40 focus:border-accent focus:border-b-[1.5px] pb-2 pt-1 font-serif text-[1.05rem] text-ink placeholder:text-ink-muted/60 transition-colors"
                        placeholder="Helen Briar"
                      />
                      {errors.name && (
                        <p id="r-name-err" className="mt-2 font-serif italic text-[0.92rem] text-accent">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="r-email" className="label block mb-2">
                        Where to write to you
                      </label>
                      <input
                        id="r-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? "r-email-err" : undefined}
                        className="w-full bg-transparent border-0 border-b border-ink/40 focus:border-accent focus:border-b-[1.5px] pb-2 pt-1 font-serif text-[1.05rem] text-ink placeholder:text-ink-muted/60 transition-colors"
                        placeholder="helen@example.com"
                      />
                      {errors.email && (
                        <p id="r-email-err" className="mt-2 font-serif italic text-[0.92rem] text-accent">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <ThemedSelect
                      id="r-cycle"
                      label="Residency cycle"
                      name="cycle"
                      value={cycle}
                      onChange={setCycle}
                      options={options}
                    />
                    {errors.cycle && (
                      <p className="-mt-4 font-serif italic text-[0.92rem] text-accent">
                        {errors.cycle}
                      </p>
                    )}

                    <div>
                      <label htmlFor="r-project" className="label block mb-2">
                        The project in a paragraph
                      </label>
                      <textarea
                        id="r-project"
                        rows={6}
                        value={project}
                        onChange={(e) => setProject(e.target.value)}
                        aria-invalid={!!errors.project}
                        aria-describedby={errors.project ? "r-proj-err" : undefined}
                        className="w-full bg-transparent border-0 border-b border-ink/40 focus:border-accent focus:border-b-[1.5px] pb-2 pt-2 font-serif text-[1.05rem] text-ink placeholder:text-ink-muted/60 leading-[1.55] resize-none transition-colors"
                        placeholder="What are you working on, and what is it like to be in the middle of it?"
                      />
                      {errors.project && (
                        <p id="r-proj-err" className="mt-2 font-serif italic text-[0.92rem] text-accent">
                          {errors.project}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="group inline-flex items-baseline gap-4 bg-accent text-on-accent px-7 py-4 font-serif italic text-[1.1rem] hover:bg-accent-hover transition-colors"
                    >
                      <span>Send the letter</span>
                      <span aria-hidden className="transition-transform group-hover:translate-x-1">
                        →
                      </span>
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
