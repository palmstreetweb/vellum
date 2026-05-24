"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { content } from "@/lib/content";

export default function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const portraitY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -100]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1, 1.08]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative overflow-hidden pt-8 md:pt-12 pb-24 md:pb-40"
    >
      <div className="max-w-[1320px] mx-auto px-5 md:px-10">
        {/* Top eyebrow with catalog mark + foreword */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12 md:mb-16">
          <span className="mono text-[0.72rem] tracking-[0.22em] text-accent uppercase">
            {content.hero.catalogMark}
          </span>
          <span className="label">{content.hero.foreword} ↓</span>
        </div>

        <div className="grid grid-cols-12 gap-x-6 gap-y-10 items-end">
          {/* Headline — column-spanning, 3 staggered lines */}
          <div className="col-span-12 lg:col-span-8 order-2 lg:order-1">
            <h1 className="display text-[clamp(3.5rem,11vw,9.5rem)] text-ink">
              {content.hero.headline.map((line, i) => (
                <motion.span
                  key={i}
                  initial={reduce ? false : { opacity: 0, y: 36, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 0.85, delay: 0.05 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                  className="block"
                >
                  {i === 1 ? (
                    <span className="serif-italic text-accent">{line}</span>
                  ) : (
                    line
                  )}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 md:mt-12 max-w-xl text-[1.05rem] md:text-[1.15rem] leading-[1.65] text-ink/85 font-serif"
            >
              {content.hero.sublede}
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.85 }}
              className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-4"
            >
              <a
                href="#catalogue"
                className="group inline-flex items-baseline gap-3 font-serif italic text-[1.05rem] text-ink border-b border-ink/40 hover:border-accent hover:text-accent pb-1 transition-colors"
              >
                Browse the catalogue
                <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
              </a>
              <a
                href="#residency"
                className="font-sans text-[0.85rem] tracking-[0.04em] text-ink-muted hover:text-ink"
              >
                Apply for the residency →
              </a>
            </motion.div>
          </div>

          {/* Portrait — overlapping, parallax */}
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="col-span-12 lg:col-span-4 order-1 lg:order-2 lg:-mb-24 lg:-mr-10"
          >
            <motion.div
              style={{ y: portraitY, scale: portraitScale }}
              className="relative aspect-[3/4] overflow-hidden bg-bg-section"
            >
              <Image
                src={content.hero.image.src}
                alt={content.hero.image.alt}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
              <span
                aria-hidden
                className="absolute top-3 left-3 mono text-[0.62rem] tracking-[0.2em] bg-bg/85 px-2 py-1 text-ink-muted uppercase"
              >
                Plate 01
              </span>
            </motion.div>
          </motion.div>
        </div>

        {/* Editorial callouts row */}
        <motion.dl
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } },
          }}
          className="mt-24 md:mt-32 grid grid-cols-2 md:grid-cols-4 border-t border-rule"
        >
          {content.hero.callouts.map((c) => (
            <motion.div
              key={c.label}
              variants={{
                hidden: reduce ? {} : { opacity: 0, y: 14 },
                show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
              }}
              className="px-4 md:px-6 py-6 md:py-8 border-b md:border-b-0 md:border-r border-rule last:border-r-0"
            >
              <dt className="label">{c.label}</dt>
              <dd className="mt-2 font-serif text-[2rem] md:text-[2.4rem] tracking-tight text-ink">
                {c.value}
              </dd>
            </motion.div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
