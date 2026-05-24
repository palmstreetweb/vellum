"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import Logo from "./Logo";
import { content } from "@/lib/content";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-[background,backdrop-filter,border] duration-500 ${
          scrolled
            ? "bg-bg/85 backdrop-blur-md border-b border-rule/60"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-[1320px] mx-auto px-5 md:px-10 py-5 md:py-6 flex items-center justify-between gap-6">
          <a
            href="#top"
            className="-m-2 p-2 rounded-sm"
            aria-label={`${"Vellum"} — return to top`}
          >
            <Logo />
          </a>

          <nav className="hidden md:flex items-center gap-9" aria-label="Primary">
            {content.nav.links.map((l) => (
              <a
                key={l.name}
                href={l.href}
                className="font-sans text-[0.82rem] tracking-[0.04em] text-ink hover:text-accent transition-colors relative group"
              >
                {l.name}
                <span
                  className="absolute -bottom-1 left-0 h-px w-0 bg-accent group-hover:w-full transition-[width] duration-400"
                  aria-hidden
                />
              </a>
            ))}
            <a
              href={content.nav.cta.href}
              className="font-serif italic text-[0.95rem] text-accent border-b border-accent/40 hover:border-accent transition-colors pb-px"
            >
              {content.nav.cta.name} →
            </a>
          </nav>

          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center w-12 h-12 -mr-3 rounded-sm text-ink"
            aria-expanded={open}
            aria-controls="vellum-mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span aria-hidden className="block w-6">
              <span
                className={`block h-px bg-ink transition-transform ${
                  open ? "translate-y-[5px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-px bg-ink mt-[5px] transition-opacity ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block h-px bg-ink mt-[5px] transition-transform ${
                  open ? "-translate-y-[6px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="vellum-mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-40 md:hidden bg-bg"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="pt-24 px-6 pb-12 h-full flex flex-col">
              <ul className="flex flex-col gap-6">
                {content.nav.links.map((l, i) => (
                  <motion.li
                    key={l.name}
                    initial={reduce ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: 0.05 + i * 0.05 }}
                  >
                    <a
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="font-serif text-[2.4rem] leading-tight text-ink"
                    >
                      <span className="mono text-[0.7rem] tracking-[0.2em] text-ink-muted align-top mr-3">
                        0{i + 1}
                      </span>
                      {l.name}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <a
                href={content.nav.cta.href}
                onClick={() => setOpen(false)}
                className="mt-auto inline-flex items-center justify-between border border-accent text-accent font-serif italic text-xl px-5 py-4 hover:bg-accent hover:text-on-accent transition-colors"
              >
                {content.nav.cta.name}
                <span aria-hidden>→</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
