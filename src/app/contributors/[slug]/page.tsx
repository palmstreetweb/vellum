import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { content } from "@/lib/content";
import { business } from "@/lib/business";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return content.contributors.people.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const person = content.contributors.people.find((p) => p.slug === slug);
  if (!person) return {};
  return {
    title: `${person.name} — ${business.name}`,
    description: person.bio,
    openGraph: {
      title: `${person.name} — ${business.name}`,
      description: person.bio,
      url: `${business.url}/contributors/${person.slug}`,
    },
  };
}

export default async function ContributorPage({ params }: Params) {
  const { slug } = await params;
  const person = content.contributors.people.find((p) => p.slug === slug);
  if (!person) return notFound();

  const others = content.contributors.people.filter((p) => p.slug !== slug).slice(0, 4);

  return (
    <>
      <Nav />
      <main className="flex-grow">
        <article className="pt-12 md:pt-20 pb-24 md:pb-32 border-b border-rule">
          <div className="max-w-[1320px] mx-auto px-5 md:px-10">
            {/* Breadcrumb */}
            <div className="flex items-center gap-3 mb-12 md:mb-16 mono text-[0.72rem] tracking-[0.18em] uppercase text-ink-muted">
              <Link href="/" className="hover:text-accent transition-colors">
                Vellum
              </Link>
              <span aria-hidden>·</span>
              <Link href="/#contributors" className="hover:text-accent transition-colors">
                Contributors
              </Link>
              <span aria-hidden>·</span>
              <span className="text-accent">{person.name}</span>
            </div>

            <div className="grid grid-cols-12 gap-x-6 gap-y-12">
              {/* Portrait */}
              <div className="col-span-12 md:col-span-5">
                <div className="relative aspect-[4/5] bg-bg-section overflow-hidden">
                  <Image
                    src={person.image.src}
                    alt={person.image.alt}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                  <span className="absolute top-3 left-3 mono text-[0.62rem] tracking-[0.2em] bg-bg/85 px-2 py-1 text-ink-muted uppercase">
                    Plate · {person.slug}
                  </span>
                </div>
              </div>

              {/* Identity + bio */}
              <div className="col-span-12 md:col-span-7 md:pl-6">
                <p className="label !text-accent mb-4">{person.role}</p>
                <h1 className="display text-[clamp(2.8rem,7vw,5.2rem)] text-ink leading-[0.92]">
                  {person.name}
                </h1>
                <p className="mt-4 font-serif italic text-[1.1rem] text-ink-muted">
                  Based in {person.region}
                </p>

                <div className="mt-10 space-y-5">
                  {person.bioLong.map((p, i) => (
                    <p
                      key={i}
                      className={`font-serif text-[1.08rem] leading-[1.65] text-ink/85 ${
                        i === 0 ? "dropcap" : ""
                      }`}
                    >
                      {p}
                    </p>
                  ))}
                </div>

                {/* Works list */}
                <div className="mt-12 md:mt-16">
                  <h2 className="label mb-6">Selected works</h2>
                  <ol className="border-t border-rule">
                    {person.works.map((w, i) => (
                      <li
                        key={i}
                        className="border-b border-rule py-4 grid grid-cols-12 gap-3 items-baseline"
                      >
                        <span className="col-span-2 md:col-span-1 mono text-[0.72rem] tracking-[0.16em] text-accent">
                          0{i + 1}
                        </span>
                        <span className="col-span-7 md:col-span-7 font-serif text-[1.08rem] text-ink">
                          {w.title}
                        </span>
                        <span className="col-span-3 md:col-span-2 mono text-[0.78rem] text-ink-muted text-right md:text-left">
                          {w.year}
                        </span>
                        <span className="col-span-12 md:col-span-2 font-serif italic text-[0.95rem] text-ink-muted md:text-right">
                          {w.format}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Links */}
                {person.links.length > 0 && (
                  <div className="mt-12 flex flex-wrap gap-6">
                    {person.links.map((l) => (
                      <a
                        key={l.label}
                        href={l.href}
                        target={l.href.startsWith("http") ? "_blank" : undefined}
                        rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="font-serif italic text-[1rem] text-accent border-b border-accent/40 hover:border-accent pb-px transition-colors"
                      >
                        {l.label} →
                      </a>
                    ))}
                  </div>
                )}

                <div className="mt-16 pt-8 border-t border-rule">
                  <Link
                    href="/#contributors"
                    className="font-serif italic text-[1.05rem] text-ink hover:text-accent transition-colors"
                  >
                    ← Return to all contributors
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* Further reading — sibling contributors */}
        {others.length > 0 && (
          <section className="py-20 md:py-28">
            <div className="max-w-[1320px] mx-auto px-5 md:px-10">
              <h2 className="label mb-10">Further reading</h2>
              <ul className="grid grid-cols-12 gap-x-6 gap-y-10">
                {others.map((o) => (
                  <li key={o.slug} className="col-span-12 sm:col-span-6 md:col-span-3">
                    <Link href={`/contributors/${o.slug}`} className="group block">
                      <div className="relative aspect-[4/5] bg-bg-section overflow-hidden">
                        <Image
                          src={o.image.src}
                          alt={o.image.alt}
                          fill
                          sizes="(max-width: 768px) 50vw, 25vw"
                          className="object-cover grayscale-0 group-hover:grayscale transition-[filter,transform] duration-700 group-hover:scale-[1.03]"
                        />
                      </div>
                      <h3 className="mt-4 font-serif text-[1.15rem] text-ink">{o.name}</h3>
                      <p className="font-serif italic text-[0.92rem] text-accent mt-1">
                        {o.role}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
