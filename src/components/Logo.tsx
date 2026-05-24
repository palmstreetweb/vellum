import { business } from "@/lib/business";

type LogoProps = {
  className?: string;
  marker?: string;
};

/**
 * Tier-1 refined wordmark: italic serif + hairline rule + standing year mark.
 * Mark stays semantic (single <span> label, no decorative image).
 */
export default function Logo({ className = "", marker = "MMXIX" }: LogoProps) {
  return (
    <span
      className={`inline-flex items-baseline gap-3 leading-none ${className}`}
      aria-label={business.name}
    >
      <span className="font-serif italic text-[1.6rem] md:text-[1.7rem] tracking-tight text-ink">
        {business.name}
      </span>
      <span
        aria-hidden
        className="hidden md:inline-block w-6 h-px bg-ink/40 translate-y-[-0.35em]"
      />
      <span
        aria-hidden
        className="hidden md:inline mono text-[0.66rem] tracking-[0.18em] text-ink-muted uppercase"
      >
        / {marker}
      </span>
    </span>
  );
}
