"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { content } from "@/lib/content";

export default function Letters() {
  const reduce = useReducedMotion();
  const { section, heading, intro } = content.letters;

  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setErr("That email looks off — try again.");
      return;
    }
    setErr("");
    setSent(true);
  };

  return (
    <section
      id="letters"
      className="relative py-28 md:py-44 border-t border-rule bg-accent text-on-accent overflow-hidden"
    >
      {/* large background numeral */}
      <span
        aria-hidden
        className="display absolute -top-16 -right-10 md:-right-20 text-[28vw] md:text-[20rem] leading-[0.8] text-on-accent/[0.07] select-none pointer-events-none"
      >
        §VI
      </span>

      <div className="relative max-w-[1320px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-12 gap-6 md:gap-10 items-end">
          <div className="col-span-12 lg:col-span-7">
            <div className="flex md:flex-col gap-4 mb-8">
              <span className="mono text-[0.78rem] tracking-[0.22em] text-on-accent/70">{section}</span>
              <span className="label hidden md:block !text-on-accent/70">Letters</span>
            </div>
            <motion.h2
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="display text-[clamp(2.6rem,7vw,5.6rem)] text-on-accent"
            >
              {heading.split(" ").map((w, i) =>
                w === "correspondence." ? (
                  <span key={i} className="serif-italic">
                    {w}
                  </span>
                ) : (
                  <span key={i}>{w} </span>
                )
              )}
            </motion.h2>
            <p className="mt-6 font-serif text-[1.1rem] leading-[1.65] text-on-accent/85 max-w-[52ch]">
              {intro}
            </p>
          </div>

          <div className="col-span-12 lg:col-span-5">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="sent"
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="border border-on-accent/40 p-8"
                >
                  <p className="font-serif italic text-[1.15rem] text-on-accent">
                    The letter is on its way. We'll write at the end of the month.
                  </p>
                  <button
                    onClick={() => {
                      setSent(false);
                      setEmail("");
                    }}
                    className="mt-4 font-sans text-[0.85rem] tracking-[0.04em] underline underline-offset-4 hover:text-on-accent/80"
                  >
                    Use a different address
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={onSubmit}
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  noValidate
                  aria-label="Subscribe to letters from Vellum"
                >
                  <label htmlFor="letters-email" className="label !text-on-accent/70 block mb-3">
                    Where to write to you
                  </label>
                  <div className="flex flex-col sm:flex-row items-stretch gap-0 border-b border-on-accent/50 focus-within:border-on-accent transition-colors">
                    <input
                      id="letters-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="reader@hudson.st"
                      aria-invalid={!!err}
                      aria-describedby={err ? "letters-err" : undefined}
                      className="flex-1 bg-transparent border-0 outline-none font-serif text-[1.15rem] text-on-accent placeholder:text-on-accent/40 py-3"
                    />
                    <button
                      type="submit"
                      className="group flex items-center gap-3 font-serif italic text-[1.05rem] text-on-accent py-3 sm:pl-4 self-start sm:self-auto"
                    >
                      Post the letter
                      <span aria-hidden className="transition-transform group-hover:translate-x-1">
                        →
                      </span>
                    </button>
                  </div>
                  {err && (
                    <p id="letters-err" className="mt-3 font-serif italic text-[0.95rem] text-on-accent/90">
                      {err}
                    </p>
                  )}
                  <p className="mt-6 font-serif italic text-[0.92rem] text-on-accent/70">
                    Once a month. The reading list, the new editions, and the occasional pencilled aside.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
