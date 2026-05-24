"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export type ThemedSelectOption = {
  value: string;
  label: string;
  description?: string;
};

type ThemedSelectProps = {
  id?: string;
  label: string;
  options: ThemedSelectOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  name?: string;
};

/**
 * Fully themed combobox replacing native <select>.
 * Accessible: keyboard nav (arrows/Enter/Esc/Home/End), correct ARIA, focus return.
 */
export default function ThemedSelect({
  id,
  label,
  options,
  value,
  onChange,
  placeholder = "Select an option",
  name,
}: ThemedSelectProps) {
  const reactId = useId();
  const triggerId = id ?? `themed-select-${reactId}`;
  const listboxId = `${triggerId}-listbox`;
  const labelId = `${triggerId}-label`;

  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number>(() => {
    const i = options.findIndex((o) => o.value === value);
    return i >= 0 ? i : 0;
  });
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const reduce = useReducedMotion();

  const selected = options.find((o) => o.value === value);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (
        listRef.current?.contains(e.target as Node) ||
        triggerRef.current?.contains(e.target as Node)
      ) {
        return;
      }
      setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  useEffect(() => {
    if (open && listRef.current) {
      const active = listRef.current.querySelector<HTMLElement>(`[data-index="${activeIndex}"]`);
      active?.scrollIntoView({ block: "nearest" });
    }
  }, [open, activeIndex]);

  const commit = (index: number) => {
    const opt = options[index];
    if (!opt) return;
    onChange(opt.value);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const onKeyDown = (e: ReactKeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        return;
      }
      setActiveIndex((i) => Math.min(options.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        return;
      }
      setActiveIndex((i) => Math.max(0, i - 1));
    } else if (e.key === "Home") {
      e.preventDefault();
      if (open) setActiveIndex(0);
    } else if (e.key === "End") {
      e.preventDefault();
      if (open) setActiveIndex(options.length - 1);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (!open) setOpen(true);
      else commit(activeIndex);
    } else if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
      triggerRef.current?.focus();
    } else if (e.key === "Tab") {
      setOpen(false);
    }
  };

  return (
    <div className="relative">
      <label
        id={labelId}
        htmlFor={triggerId}
        className="label block mb-2"
      >
        {label}
      </label>
      {name && <input type="hidden" name={name} value={value} />}
      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-labelledby={`${labelId} ${triggerId}`}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={onKeyDown}
        className="w-full text-left bg-transparent border-0 border-b border-ink/40 focus:border-accent focus:border-b-[1.5px] pb-2 pt-1 font-serif text-[1.05rem] text-ink flex items-center justify-between gap-3 transition-colors"
      >
        <span className={selected ? "text-ink" : "text-ink-muted italic"}>
          {selected ? selected.label : placeholder}
        </span>
        <span
          aria-hidden
          className={`text-accent transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        >
          ▾
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            ref={listRef}
            id={listboxId}
            role="listbox"
            aria-labelledby={labelId}
            tabIndex={-1}
            initial={reduce ? false : { opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="absolute z-30 left-0 right-0 mt-2 bg-bg border border-rule shadow-[0_18px_44px_-22px_rgba(26,22,18,0.35)] max-h-72 overflow-auto"
          >
            {options.map((opt, i) => {
              const isSelected = opt.value === value;
              const isActive = i === activeIndex;
              return (
                <li
                  key={opt.value}
                  data-index={i}
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => commit(i)}
                  onMouseEnter={() => setActiveIndex(i)}
                  className={`px-5 py-4 cursor-pointer border-b border-rule/60 last:border-b-0 transition-colors ${
                    isActive ? "bg-bg-deep" : ""
                  } ${isSelected ? "text-accent" : "text-ink"}`}
                >
                  <div className="font-serif text-[1.02rem] flex items-center gap-3">
                    <span
                      className={`mono text-[0.7rem] tracking-[0.18em] uppercase ${
                        isSelected ? "text-accent" : "text-ink-muted"
                      }`}
                    >
                      0{i + 1}
                    </span>
                    <span>{opt.label}</span>
                  </div>
                  {opt.description && (
                    <p className="mt-1 font-serif italic text-[0.88rem] text-ink-muted leading-[1.45]">
                      {opt.description}
                    </p>
                  )}
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
