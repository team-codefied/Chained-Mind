import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { BuyButton } from "@/components/BuyButton";
import { JsonLd } from "@/components/JsonLd";
import { CircuitBackground } from "@/components/Graphics";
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

      {/* Hero: typographic banner, cover as a faint backdrop */}
      <section className="grain relative isolate overflow-hidden bg-midnight pb-24 pt-44">
        <Image
          src="/images/chained-mind-cover.jpg"
          alt=""
          aria-hidden
          fill
          priority
          sizes="100vw"
          className="-z-10 scale-125 object-cover opacity-[0.14] blur-2xl"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-midnight/60 via-navy/70 to-navy" />
        <div className="relative mx-auto max-w-5xl px-6 text-center">
          <p className="eyebrow mb-6">Books</p>
          <h1 className="display text-5xl sm:text-7xl lg:text-8xl">CHAINED MIND</h1>
          <p className="mt-6 text-2xl font-light italic text-steel sm:text-3xl">Manipulated Under Pressure</p>
          <div className="mx-auto my-8 flex items-center justify-center gap-4 text-xs uppercase tracking-[0.3em] text-ivory/60">
            <span className="h-px w-12 bg-steel/50" />
            By Michael Oleniacz
            <span className="h-px w-12 bg-steel/50" />
          </div>
        </div>
      </section>

      {/* Book detail: cover + synopsis on ivory */}
      <section className="bg-ivory py-28 text-midnight">
        <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal className="mx-auto">
            <div className="relative [perspective:1400px]">
              <Image
                src="/images/chained-mind-cover.jpg"
                alt="CHAINED MIND: Manipulated Under Pressure by Michael Oleniacz – book cover"
                width={1323}
                height={2000}
                sizes="(max-width: 640px) 256px, 340px"
                className="book-3d w-64 [transform:rotateY(-14deg)] sm:w-80"
              />
              <div aria-hidden className="mx-auto mt-10 h-4 w-52 rounded-[50%] bg-midnight/25 blur-xl" />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-xs font-medium uppercase tracking-[0.32em] text-teal">About the Book</p>
            <h2 className="display mt-5 text-3xl leading-[1.1] sm:text-4xl">What happens when life&rsquo;s struggles become impossible to ignore?</h2>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-midnight/80">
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
            <div className="mt-10 flex flex-wrap gap-4">
              <BuyButton variant="dark" />
              <a href="#inside" className="btn border-midnight text-midnight hover:bg-midnight hover:text-ivory">Inside the Book</a>
            </div>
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
    </>
  );
}
