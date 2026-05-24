"use client";

import { motion, useReducedMotion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { content } from "@/lib/content";

export default function Faq() {
  const reduce = useReducedMotion();
  const { heading, items } = content.faq;
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-24 md:py-40 border-t border-rule">
      <div className="max-w-[1320px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-12 gap-6 md:gap-10 mb-16 md:mb-20">
          <div className="col-span-12 md:col-span-3 flex md:flex-col gap-4">
            <span className="mono text-[0.78rem] tracking-[0.22em] text-accent">§ VII</span>
            <span className="label hidden md:block">Frequently asked</span>
          </div>
          <div className="col-span-12 md:col-span-9">
            <motion.h2
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 0.85 }}
              className="display text-[clamp(2.2rem,5vw,4.2rem)] text-ink"
            >
              {heading}
            </motion.h2>
          </div>
        </div>

        <ul className="border-t border-rule">
          {items.map((q, i) => {
            const isOpen = open === i;
            return (
              <li key={i} className="border-b border-rule">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  className="w-full text-left py-6 md:py-8 grid grid-cols-12 gap-4 items-baseline group"
                >
                  <span className="col-span-2 md:col-span-1 mono text-[0.72rem] tracking-[0.2em] text-accent">
                    0{i + 1}
                  </span>
                  <span className="col-span-9 md:col-span-9 font-serif text-[1.2rem] md:text-[1.5rem] text-ink leading-snug">
                    {q.question}
                  </span>
                  <span
                    aria-hidden
                    className={`col-span-1 md:col-span-2 text-right text-accent font-serif text-[1.4rem] transition-transform ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${i}`}
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-12 gap-4 pb-8">
                        <div className="col-span-12 md:col-start-2 md:col-span-9">
                          <p className="font-serif text-[1.02rem] md:text-[1.08rem] leading-[1.65] text-ink/85 max-w-[62ch]">
                            {q.answer}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
