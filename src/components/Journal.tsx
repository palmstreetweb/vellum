"use client";

import { motion, useReducedMotion } from "motion/react";
import { content } from "@/lib/content";

export default function Journal() {
  const reduce = useReducedMotion();
  const { section, heading, intro, issues } = content.journal;

  return (
    <section id="journal" className="relative py-24 md:py-40 border-t border-rule bg-bg-deep/40">
      <div className="max-w-[1320px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-12 gap-6 md:gap-10 mb-16 md:mb-24">
          <div className="col-span-12 md:col-span-3 flex md:flex-col gap-4">
            <span className="mono text-[0.78rem] tracking-[0.22em] text-accent">{section}</span>
            <span className="label hidden md:block">The Journal</span>
          </div>
          <div className="col-span-12 md:col-span-9">
            <motion.h2
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="display text-[clamp(2.4rem,6vw,5.2rem)] text-ink mb-8"
            >
              {heading}
            </motion.h2>
            <p className="font-serif text-[1.05rem] md:text-[1.15rem] leading-[1.65] text-ink/85 max-w-[58ch]">
              {intro}
            </p>
          </div>
        </div>

        <ol className="border-t border-rule">
          {issues.map((iss, i) => (
            <motion.li
              key={iss.number}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="border-b border-rule"
            >
              <a
                href="#letters"
                className="group grid grid-cols-12 gap-4 items-baseline py-7 md:py-9 transition-colors hover:bg-bg/40 px-3 md:px-6 -mx-3 md:-mx-6"
              >
                <span className="col-span-3 md:col-span-2 mono text-[0.78rem] tracking-[0.16em] text-ink-muted uppercase">
                  {iss.number}
                </span>
                <span className="hidden md:block md:col-span-2 label">{iss.season}</span>
                <h3 className="col-span-9 md:col-span-5 font-serif text-[1.4rem] md:text-[1.8rem] leading-tight text-ink">
                  <span className="serif-italic text-accent">{iss.title}</span>
                </h3>
                <span className="hidden md:flex md:col-span-2 font-serif text-[0.92rem] text-ink-muted truncate">
                  {iss.contributors.join(" · ")}
                </span>
                <span className="col-span-12 md:col-span-1 md:text-right font-serif italic text-[0.95rem] mt-2 md:mt-0">
                  {iss.available ? (
                    <span className="text-accent group-hover:underline">Read →</span>
                  ) : (
                    <span className="text-ink-muted">Sold out</span>
                  )}
                </span>
                <span className="col-span-12 md:hidden label mt-1">
                  {iss.season} · {iss.contributors.join(" · ")}
                </span>
              </a>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
