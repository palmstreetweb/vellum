import { business } from "@/lib/business";
import { content } from "@/lib/content";

const utm = `?utm_source=${encodeURIComponent(
  business.name.toLowerCase().replace(/\s+/g, "-")
)}`;

export default function Footer() {
  const { copyright, statement, links } = content.footer;

  return (
    <footer className="relative bg-bg-deep border-t border-rule pt-24 md:pt-32 pb-12 overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-12 gap-10">
          {/* Brand block */}
          <div className="col-span-12 md:col-span-5">
            <p className="mono text-[0.72rem] tracking-[0.22em] text-ink-muted uppercase mb-6">
              The Press · 142 Hudson St · NY
            </p>
            <p className="font-serif italic text-[1.45rem] md:text-[1.7rem] leading-[1.35] text-ink max-w-[28ch]">
              "We make fewer books, but each of them more carefully than the next."
            </p>
            <p className="mt-6 font-serif text-[0.95rem] text-ink-muted max-w-[36ch]">
              {business.tagline}
            </p>
          </div>

          {/* Nav + socials */}
          <div className="col-span-12 md:col-span-3">
            <h3 className="label mb-4">Sections</h3>
            <ul className="space-y-3">
              {content.nav.links.map((l) => (
                <li key={l.name}>
                  <a
                    href={l.href}
                    className="font-serif text-[1rem] text-ink hover:text-accent transition-colors"
                  >
                    {l.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-12 md:col-span-4">
            <h3 className="label mb-4">Contact</h3>
            <ul className="space-y-3 font-serif text-[1rem] text-ink">
              <li>
                <a
                  href={`mailto:${business.email}`}
                  className="hover:text-accent transition-colors"
                >
                  {business.email}
                </a>
              </li>
              <li className="text-ink-muted">{business.phone}</li>
              <li className="text-ink-muted">{business.address}</li>
            </ul>
            <h3 className="label mt-8 mb-4">Elsewhere</h3>
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {business.socials.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-serif italic text-[0.95rem] text-ink hover:text-accent transition-colors"
                  >
                    {s.name} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Mega wordmark */}
        <div
          aria-hidden
          className="display italic mt-16 md:mt-24 leading-[0.78] tracking-[-0.03em] text-[26vw] md:text-[22rem] text-ink/90 select-none"
        >
          vellum
        </div>

        {/* Colophon row */}
        <div className="border-t border-rule mt-10 pt-6 flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
          <div className="space-y-1 font-serif italic text-[0.85rem] text-ink-muted">
            <p>{copyright}</p>
            <p>{statement}</p>
          </div>
          <ul className="flex flex-wrap gap-x-5 gap-y-1 mono text-[0.72rem] uppercase tracking-[0.16em] text-ink-muted">
            {links.map((l) => (
              <li key={l.name}>
                <a href={l.href} className="hover:text-accent transition-colors">
                  {l.name}
                </a>
              </li>
            ))}
            <li>
              <a
                href={`https://palmstreetweb.design${utm}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors"
              >
                Website by Palm Street Web ↗
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
