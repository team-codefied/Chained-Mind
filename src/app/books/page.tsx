import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Plus } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { BuyButton } from "@/components/BuyButton";
import { JsonLd } from "@/components/JsonLd";
import { ChainLinks, CircuitBackground, GlowOrbs, ParallaxCover } from "@/components/Graphics";
import { BUY_URL, AUTHOR, BOOK, CHAPTERS, SITE_URL, SUBTITLE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Books | CHAINED MIND",
  description:
    "CHAINED MIND: Manipulated Under Pressure, an autobiographical memoir in thirteen chapters by Michael Oleniacz, from Poland to New York and through addiction and incarceration.",
  alternates: { canonical: "/books" },
};

const DETAILS = [
  ["Title", "CHAINED MIND"],
  ["Subtitle", "Manipulated Under Pressure"],
  ["Author", "Michael Oleniacz"],
  ["Format", "Memoir / Autobiography"],
  ["Chapters", "13"],
  ["Language", "English"],
];

export default function Books() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Book",
          name: `${BOOK.toUpperCase()}: ${SUBTITLE}`,
          alternativeHeadline: SUBTITLE,
          author: { "@type": "Person", name: AUTHOR },
          genre: "Memoir",
          inLanguage: "en",
          image: `${SITE_URL}/images/chained-mind-cover.jpg`,
          url: `${SITE_URL}/books`,
          offers: { "@type": "Offer", url: BUY_URL, availability: "https://schema.org/InStock" },
        }}
      />

      {/* Hero: the book up front */}
      <section className="grain relative isolate overflow-hidden bg-gradient-to-b from-midnight via-navy to-teal/50 pb-28 pt-36">
        <GlowOrbs />
        <CircuitBackground className="opacity-50" />
        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="eyebrow mb-6">Featured Publication</p>
            <h1 className="display text-6xl sm:text-7xl lg:text-8xl">CHAINED MIND</h1>
            <p className="mt-5 text-2xl font-light italic text-steel">Manipulated Under Pressure</p>
            <p className="mt-2 text-xs uppercase tracking-[0.3em] text-ivory/60">A memoir by Michael Oleniacz</p>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-ivory/75">
              An honest, first-person account of addiction, psychological struggle and incarceration, from a village in Poland to the streets of New York.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <BuyButton label="Buy on Amazon" />
              <a href="#inside" className="btn btn-ghost">Inside the Book</a>
            </div>
            <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-steel/25 pt-6 text-xs uppercase tracking-[0.2em] text-ivory/60">
              <li>Memoir</li>
              <li>13 Chapters</li>
              <li>English</li>
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-sm">
            <ChainLinks count={6} className="absolute -top-20 left-1/2 hidden -translate-x-1/2 opacity-70 sm:flex" />
            <div className="absolute -inset-10 rounded-full bg-steel/20 blur-3xl" />
            <ParallaxCover>
              <Image
                src="/images/chained-mind-cover.jpg"
                alt="CHAINED MIND: Manipulated Under Pressure by Michael Oleniacz – book cover"
                width={1323}
                height={2000}
                priority
                sizes="(max-width: 1024px) 80vw, 400px"
                className="relative w-full shadow-[0_40px_90px_-20px_rgba(0,0,0,0.85)] ring-1 ring-steel/30"
              />
            </ParallaxCover>
          </div>
        </div>
      </section>

      {/* Synopsis: light editorial band */}
      <section className="bg-ivory py-28 text-midnight">
        <div className="mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-[1fr_1fr]">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.32em] text-teal">About the Book</p>
            <h2 className="display mt-5 text-4xl leading-[1.1] sm:text-5xl">What happens when life&rsquo;s struggles become impossible to ignore?</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="space-y-6 text-lg leading-relaxed text-midnight/80">
              <p>
                CHAINED MIND is an autobiographical account of Michael Oleniacz&rsquo;s experiences, tracing his journey from Poland to New York and through
                the challenges of addiction, psychological suffering, crime, and incarceration.
              </p>
              <p>
                Across thirteen chapters, Michael shares personal memories, difficult decisions, relationships, and his experiences within the American
                correctional system. Through an honest first-person narrative, the book explores the complicated relationship between personal choices,
                psychological struggles, and the circumstances that shape a person&rsquo;s life.
              </p>
            </div>
            <dl className="mt-10 grid grid-cols-3 border-y border-midnight/15 py-6">
              {DETAILS.filter(([k]) => ["Format", "Chapters", "Language"].includes(k)).map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[0.65rem] uppercase tracking-[0.22em] text-teal">{k}</dt>
                  <dd className="mt-1 text-sm font-semibold sm:text-base">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Table of contents */}
      <section id="inside" className="relative scroll-mt-20 overflow-hidden py-28">
        <CircuitBackground className="opacity-30" />
        <div className="relative mx-auto max-w-6xl px-6">
          <Reveal className="mb-16 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow mb-4">Contents</p>
              <h2 className="display text-4xl sm:text-5xl">Inside the Book</h2>
            </div>
            <p className="text-sm text-ivory/55">Thirteen chapters. One story.</p>
          </Reveal>
          <ol className="grid gap-x-16 border-t border-steel/25 md:grid-cols-2">
            {CHAPTERS.map((c, i) => (
              <Reveal as="li" key={c} delay={(i % 7) * 0.04}>
                <div className="group flex items-center gap-6 border-b border-steel/25 py-6 transition-colors hover:bg-teal/30">
                  <span className="w-16 text-4xl font-bold tabular-nums text-steel/40 transition-colors group-hover:text-steel">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-lg font-medium transition-transform duration-300 group-hover:translate-x-2">{c}</span>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Details strip */}
      <section className="border-y border-steel/20 bg-midnight">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 divide-steel/20 md:grid-cols-3 lg:grid-cols-6 lg:divide-x">
          {DETAILS.map(([k, v]) => (
            <div key={k} className="border-b border-steel/20 px-6 py-8 lg:border-b-0">
              <dt className="text-[0.65rem] uppercase tracking-[0.25em] text-steel">{k}</dt>
              <dd className="mt-2 font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Buy */}
      <section className="grain relative overflow-hidden bg-gradient-to-br from-teal to-navy py-24">
        <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center gap-10 px-6 text-center md:flex-row md:text-left">
          <Image src="/images/chained-mind-cover.jpg" alt="CHAINED MIND book cover" width={1323} height={2000} sizes="144px" className="book-3d w-28 md:w-36" />
          <div className="flex-1">
            <h2 className="display text-3xl sm:text-4xl">Read the story behind the person.</h2>
            <p className="mt-3 text-ivory/70">CHAINED MIND: Manipulated Under Pressure is available now on Amazon.</p>
          </div>
          <div className="flex flex-col gap-3">
            <BuyButton />
            <Link href="/contact?subject=Book%20Inquiry" className="btn btn-ghost">
              Book Inquiry <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Future publications */}
      <section className="py-28">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal className="mb-12">
            <p className="eyebrow mb-4">Library</p>
            <h2 className="display text-4xl sm:text-5xl">All Publications</h2>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <Reveal>
              <a href={BUY_URL} target="_blank" rel="noopener noreferrer" className="group block">
                <div className="overflow-hidden border border-steel/25 transition duration-500 group-hover:-translate-y-2 group-hover:border-steel">
                  <Image src="/images/chained-mind-cover.jpg" alt="CHAINED MIND cover" width={1323} height={2000} sizes="280px" className="w-full" />
                </div>
                <h3 className="mt-4 font-semibold">CHAINED MIND</h3>
                <p className="text-sm text-ivory/55">Manipulated Under Pressure</p>
              </a>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="flex aspect-[1323/2000] flex-col items-center justify-center gap-3 border border-dashed border-steel/40 text-center text-steel/70">
                <Plus size={28} strokeWidth={1.2} />
                <span className="px-6 text-xs uppercase tracking-[0.25em]">Next title coming soon</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
