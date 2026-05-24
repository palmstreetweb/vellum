"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { content } from "@/lib/content";

export default function Catalogue() {
  const reduce = useReducedMotion();
  const { section, heading, intro, items } = content.catalogue;

  const marker = "Recent editions · Limited print runs · 500 – 1,200 copies · Numbered and signed";

  return (
    <section id="catalogue" className="relative py-24 md:py-40 border-t border-rule bg-bg-deep/50">
      {/* Marquee marker */}
      <div className="overflow-hidden border-y border-rule/60 bg-bg-deep/70 mb-24 md:mb-32">
        <div className="marquee whitespace-nowrap flex gap-12 py-3 font-serif italic text-[0.95rem] text-ink-muted">
          {[...Array(8)].map((_, i) => (
            <span key={i} className="flex items-center gap-12">
              {marker}
              <span aria-hidden className="text-accent">✦</span>
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-[1320px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-12 gap-6 md:gap-10 mb-16 md:mb-24">
          <div className="col-span-12 md:col-span-3 flex md:flex-col gap-4">
            <span className="mono text-[0.78rem] tracking-[0.22em] text-accent">{section}</span>
            <span className="label hidden md:block">Catalogue</span>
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

        {/* Catalogue grid — staggered, with the first card spanning wider */}
        <ul className="grid grid-cols-12 gap-x-6 gap-y-16 md:gap-y-24">
          {items.map((item, i) => {
            const wide = i % 5 === 0;
            const offsetUp = i % 3 === 1;
            return (
              <motion.li
                key={item.catalog}
                initial={reduce ? false : { opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: (i % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className={`col-span-12 sm:col-span-6 ${wide ? "lg:col-span-8" : "lg:col-span-4"} ${
                  offsetUp ? "lg:mt-[-3rem]" : ""
                }`}
              >
                <article className="group">
                  <div className="relative overflow-hidden bg-bg-section aspect-[4/5]">
                    <Image
                      src={item.cover.src}
                      alt={item.cover.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className={`object-cover transition-[transform,filter] duration-700 ease-out group-hover:scale-[1.04] ${
                        reduce ? "" : "will-change-transform"
                      }`}
                    />
                    <span className="absolute top-3 left-3 mono text-[0.62rem] tracking-[0.2em] bg-bg/90 text-ink px-2 py-1 uppercase">
                      Cat. {item.catalog}
                    </span>
                    <span className="absolute bottom-3 right-3 mono text-[0.62rem] tracking-[0.18em] bg-accent text-on-accent px-2 py-1 uppercase">
                      {item.edition}
                    </span>
                  </div>

                  <div className="mt-6 grid grid-cols-12 gap-3 items-baseline">
                    <h3 className="col-span-12 md:col-span-8 font-serif text-[1.55rem] md:text-[1.75rem] leading-[1.1] text-ink">
                      {item.title}
                    </h3>
                    <span className="col-span-12 md:col-span-4 font-serif italic text-[1rem] text-ink-muted md:text-right">
                      {item.year}
                    </span>
                  </div>
                  <p className="mt-2 font-serif italic text-[1rem] text-accent">
                    by {item.author}
                  </p>
                  <p className="mt-4 font-serif text-[1rem] leading-[1.6] text-ink/85 max-w-[42ch]">
                    {item.blurb}
                  </p>
                  <p className="mt-4 label">{item.format}</p>
                </article>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
