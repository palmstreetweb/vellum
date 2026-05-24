"use client";

import { motion, useReducedMotion } from "motion/react";
import { content } from "@/lib/content";

export default function Manifesto() {
  const reduce = useReducedMotion();
  const { section, heading, body, marginalia } = content.manifesto;

  return (
    <section id="manifesto" className="relative py-24 md:py-40 border-t border-rule">
      <div className="max-w-[1320px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-12 gap-6 md:gap-10">
          <div className="col-span-12 md:col-span-3 flex md:flex-col md:items-start gap-4 md:gap-6 mb-6 md:mb-0">
            <span className="mono text-[0.78rem] tracking-[0.22em] text-accent">{section}</span>
            <span className="label hidden md:block">Manifesto</span>
          </div>

          <div className="col-span-12 md:col-span-9">
            <motion.h2
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="display text-[clamp(2.4rem,6vw,5.2rem)] text-ink mb-12 md:mb-16 max-w-[26ch]"
            >
              {heading.split(" ").map((word, i) =>
                word.includes("slow") ? (
                  <span key={i} className="serif-italic text-accent">
                    {word}{" "}
                  </span>
                ) : (
                  <span key={i}>{word} </span>
                )
              )}
            </motion.h2>

            <div className="grid grid-cols-12 gap-x-6 gap-y-10">
              <div className="col-span-12 lg:col-span-8">
                {body.map((p, i) => (
                  <motion.p
                    key={i}
                    initial={reduce ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.65, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                    className={`font-serif text-[1.1rem] md:text-[1.2rem] leading-[1.65] text-ink mb-6 last:mb-0 ${
                      i === 0 ? "dropcap" : ""
                    }`}
                  >
                    {p}
                  </motion.p>
                ))}
              </div>

              {/* Marginalia — small notes in the right column */}
              <aside className="col-span-12 lg:col-span-4 lg:pl-6 lg:border-l lg:border-rule space-y-8">
                {marginalia.map((m, i) => (
                  <motion.figure
                    key={i}
                    initial={reduce ? false : { opacity: 0, x: 12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
                  >
                    <blockquote className="font-serif italic text-[0.98rem] leading-[1.55] text-ink/80">
                      &ldquo;{m.note}&rdquo;
                    </blockquote>
                    <figcaption className="mt-3 label">— {m.cite}</figcaption>
                  </motion.figure>
                ))}
              </aside>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
