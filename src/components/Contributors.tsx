"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { content } from "@/lib/content";

export default function Contributors() {
  const reduce = useReducedMotion();
  const { section, heading, intro, people } = content.contributors;

  return (
    <section id="contributors" className="relative py-24 md:py-40 border-t border-rule">
      <div className="max-w-[1320px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-12 gap-6 md:gap-10 mb-16 md:mb-24">
          <div className="col-span-12 md:col-span-3 flex md:flex-col gap-4">
            <span className="mono text-[0.78rem] tracking-[0.22em] text-accent">{section}</span>
            <span className="label hidden md:block">Contributors</span>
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

        <ul className="grid grid-cols-12 gap-x-6 gap-y-12">
          {people.map((p, i) => (
            <motion.li
              key={p.slug}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className={`col-span-12 sm:col-span-6 ${
                i === 0 ? "lg:col-span-6" : "lg:col-span-3"
              }`}
            >
              <Link
                href={`/contributors/${p.slug}`}
                className="group block focus:outline-none"
              >
                <div className="relative overflow-hidden bg-bg-section aspect-[4/5]">
                  <Image
                    src={p.image.src}
                    alt={p.image.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover grayscale-0 group-hover:grayscale transition-[filter,transform] duration-700 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-3 left-3 mono text-[0.6rem] tracking-[0.2em] bg-bg/90 text-ink-muted px-2 py-1 uppercase">
                    No. {String(i + 1).padStart(2, "0")}
                  </span>
                  <div
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/55 to-transparent h-1/3 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  />
                  <span className="absolute bottom-3 right-3 font-serif italic text-on-accent text-[0.85rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    Read biography →
                  </span>
                </div>
                <div className="mt-5">
                  <h3 className="font-serif text-[1.3rem] text-ink leading-tight">
                    {p.name}
                  </h3>
                  <p className="font-serif italic text-[0.95rem] text-accent mt-1">
                    {p.role}
                  </p>
                  <p className="label mt-2">{p.region}</p>
                  <p className="mt-3 font-serif text-[0.98rem] leading-[1.55] text-ink/80">
                    {p.bio}
                  </p>
                </div>
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
