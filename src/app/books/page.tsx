import Image from "next/image";
import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { BuyButton } from "@/components/BuyButton";
import { JsonLd } from "@/components/JsonLd";
import { BUY_URL, AUTHOR, BOOK, CHAPTERS, SITE_URL, SUBTITLE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Books | CHAINED MIND",
  description:
    "CHAINED MIND: Manipulated Under Pressure, an autobiographical memoir in thirteen chapters by Michael Oleniacz, from Poland to New York and through addiction and incarceration.",
  alternates: { canonical: "/books" },
};

const DETAILS = [
  ["Title", "CHAINED MIND"],
  ["Author", "Michael Oleniacz"],
  ["Subtitle", "Manipulated Under Pressure"],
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
          numberOfPages: undefined,
          image: `${SITE_URL}/images/chained-mind-cover.jpg`,
          url: `${SITE_URL}/books`,
          offers: { "@type": "Offer", url: BUY_URL, availability: "https://schema.org/InStock" },
        }}
      />
      <PageHero eyebrow="Featured Book" title="CHAINED MIND" subtitle="Manipulated Under Pressure · By Michael Oleniacz" />

      <section className="py-24">
        <div className="mx-auto grid max-w-7xl items-start gap-16 px-6 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <div className="relative mx-auto w-72 lg:sticky lg:top-28 sm:w-96">
              <div className="absolute -inset-8 rounded-full bg-steel/20 blur-3xl" />
              <Image
                src="/images/chained-mind-cover.jpg"
                alt="CHAINED MIND book cover: a chained man in deep blue tones above the name Michael Oleniacz"
                width={1323}
                height={2000}
                sizes="(max-width: 640px) 288px, 384px"
                className="relative w-full shadow-2xl ring-1 ring-steel/30"
              />
            </div>
          </Reveal>

          <div>
            <Reveal>
              <h2 className="display text-3xl sm:text-4xl">About the Book</h2>
              <p className="mt-6 text-2xl font-light italic text-steel">What happens when life&rsquo;s struggles become impossible to ignore?</p>
              <p className="mt-6 text-lg leading-relaxed text-ivory/80">
                CHAINED MIND is an autobiographical account of Michael Oleniacz&rsquo;s experiences, tracing his journey from Poland to New York and through
                the challenges of addiction, psychological suffering, crime, and incarceration.
              </p>
              <p className="mt-5 text-lg leading-relaxed text-ivory/80">
                Across thirteen chapters, Michael shares personal memories, difficult decisions, relationships, and his experiences within the American
                correctional system. Through an honest first-person narrative, the book explores the complicated relationship between personal choices,
                psychological struggles, and the circumstances that shape a person&rsquo;s life.
              </p>
              <div className="mt-10">
                <BuyButton label="Explore / Buy the Book" />
              </div>
            </Reveal>

            <Reveal className="mt-20">
              <h2 className="display mb-8 text-3xl sm:text-4xl">Inside the Book</h2>
              <ol className="grid gap-x-10 sm:grid-cols-2">
                {CHAPTERS.map((c, i) => (
                  <li key={c} className="group flex items-baseline gap-5 border-b border-steel/20 py-4 transition-colors hover:border-steel">
                    <span className="w-8 text-sm font-semibold tabular-nums text-steel">{String(i + 1).padStart(2, "0")}</span>
                    <span className="transition-transform duration-300 group-hover:translate-x-1.5">{c}</span>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal className="mt-20">
              <h2 className="display mb-8 text-3xl sm:text-4xl">Book Details</h2>
              <dl className="border border-steel/25">
                {DETAILS.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[8rem_1fr] border-b border-steel/15 px-6 py-4 last:border-0 odd:bg-teal/30">
                    <dt className="text-xs uppercase tracking-[0.2em] text-steel">{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-midnight py-24 text-center">
        <Reveal className="mx-auto max-w-2xl px-6">
          <p className="eyebrow mb-4">Future Publications</p>
          <h2 className="display text-3xl sm:text-4xl">More stories to come.</h2>
          <p className="mt-4 text-ivory/65">Additional titles will appear here as they are published.</p>
        </Reveal>
      </section>
    </>
  );
}
