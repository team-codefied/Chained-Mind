import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Music, Music2, Music4, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { ChainLinks, CircuitBackground, GlowOrbs } from "@/components/Graphics";
import { BuyButton } from "@/components/BuyButton";
import { QuoteBand } from "@/components/QuoteBand";

export const metadata: Metadata = {
  title: "About the Author",
  description:
    "Michael Oleniacz was born in Kolbuszowa, Poland, and later moved to New York. Learn about his life in music and the personal experiences behind CHAINED MIND.",
  alternates: { canonical: "/about" },
};

// Drop an approved portrait at public/images/author.jpg and it appears automatically.
const PHOTO = fs.existsSync(path.join(process.cwd(), "public/images/author.jpg")) ? "/images/author.jpg" : null;

const FACTS = [
  ["Born", "Kolbuszowa, Poland"],
  ["Early years", "Trzesówka"],
  ["Moved to", "New York"],
  ["First book", "Chained Mind"],
];

const INSTRUMENTS = [
  { icon: Music, name: "Clarinet", text: "His primary instrument, studied from childhood." },
  { icon: Music2, name: "Saxophone", text: "An interest that grew alongside his early training." },
  { icon: Music4, name: "Piano", text: "A third voice in a life shaped by music." },
];

export default function About() {
  return (
    <>
      <section className="grain relative isolate overflow-hidden bg-gradient-to-b from-midnight via-navy to-teal/50 pb-24 pt-40">
        <GlowOrbs />
        <CircuitBackground className="opacity-50" />
        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="eyebrow mb-5">About Michael Oleniacz</p>
            <h1 className="display text-5xl sm:text-6xl lg:text-7xl">A Life Told Through Personal Experience.</h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-ivory/75">
              Every experience leaves a mark. Every story deserves a voice. This is the story behind the author of CHAINED MIND.
            </p>
            <dl className="mt-12 grid max-w-xl grid-cols-2 gap-px border border-steel/25 bg-steel/25 sm:grid-cols-4">
              {FACTS.map(([k, v]) => (
                <div key={k} className="bg-midnight/90 p-4">
                  <dt className="text-[0.65rem] uppercase tracking-[0.22em] text-steel">{k}</dt>
                  <dd className="mt-1 text-sm font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Arch portrait echoing the logo's arc */}
          <div className="relative mx-auto w-full max-w-sm">
            <div aria-hidden className="absolute -inset-4 rounded-t-full border border-steel/40" />
            <div aria-hidden className="absolute -inset-8 rounded-t-full border border-steel/15" />
            <div className="relative aspect-[3/4] overflow-hidden rounded-t-full border border-steel/40 bg-gradient-to-b from-teal to-midnight">
              {PHOTO ? (
                <Image src={PHOTO} alt="Portrait of author Michael Oleniacz" fill priority sizes="384px" className="object-cover" />
              ) : (
                <>
                  <ChainLinks count={5} className="absolute left-1/2 top-4 -translate-x-1/2 opacity-70" />
                  <div className="absolute inset-x-0 bottom-0 flex flex-col items-center pb-12 text-center">
                    <span className="text-[9rem] font-bold italic leading-none text-ivory/90">M</span>
                    <span className="mt-4 text-[0.65rem] uppercase tracking-[0.3em] text-steel">Official portrait coming soon</span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-28">
        <div className="mx-auto grid max-w-6xl gap-16 px-6 lg:grid-cols-[0.45fr_1fr]">
          <Reveal>
            <p className="eyebrow mb-4">His Story</p>
            <h2 className="display text-3xl sm:text-4xl">Where it started, and where it led.</h2>
          </Reveal>
          <div className="space-y-7 text-lg leading-relaxed text-ivory/80">
            <Reveal>
              <p className="text-xl text-ivory first-letter:float-left first-letter:mr-3 first-letter:text-6xl first-letter:font-bold first-letter:leading-[0.9] first-letter:text-steel">
                Michael Oleniacz was born in Kolbuszowa, Poland, and spent his early years in the small village of Trzesówka. Music became an important part of
                his early life.
              </p>
            </Reveal>
            <Reveal>
              <p>
                After moving to New York with his family, Michael continued exploring music and became involved in music production, creating beats and working
                with other aspiring artists.
              </p>
            </Reveal>
            <Reveal>
              <p>
                His life journey took him through experiences that profoundly shaped his perspective. Through his writing, Michael shares a personal account of
                difficult choices, addiction, psychological struggles, relationships, and incarceration.
              </p>
            </Reveal>
            <Reveal>
              <p>
                His book, CHAINED MIND: Manipulated Under Pressure, reflects these experiences through an unfiltered first-person narrative. Michael&rsquo;s
                intention is to put his experiences into words and give readers an opportunity to understand the story behind the person.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-midnight py-28">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal className="mb-14 text-center">
            <p className="eyebrow mb-4">A Life in Music</p>
            <h2 className="display text-3xl sm:text-5xl">He began studying music as a child.</h2>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {INSTRUMENTS.map(({ icon: Icon, name, text }, i) => (
              <Reveal key={name} delay={i * 0.1}>
                <div className="group h-full border border-steel/25 bg-navy p-8 text-center transition duration-500 hover:-translate-y-2 hover:border-steel">
                  <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-steel/50 text-steel transition-colors group-hover:bg-steel group-hover:text-midnight">
                    <Icon size={26} strokeWidth={1.4} />
                  </span>
                  <h3 className="mt-6 text-xl font-semibold">{name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ivory/65">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <QuoteBand quote="Every experience leaves a mark. Every story deserves a voice." />

      <section className="relative overflow-hidden py-28">
        <div className="mx-auto grid max-w-5xl items-center gap-12 px-6 md:grid-cols-[auto_1fr]">
          <Reveal>
            <Image src="/images/chained-mind-cover.jpg" alt="CHAINED MIND book cover" width={1323} height={2000} sizes="200px" className="book-3d mx-auto w-44 sm:w-52" />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow mb-4">The Book</p>
            <h2 className="display text-3xl sm:text-4xl">Read the story behind the person.</h2>
            <p className="mt-5 max-w-lg text-ivory/70">CHAINED MIND: Manipulated Under Pressure. An honest, first-person memoir in thirteen chapters.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/books" className="btn btn-solid">Explore the Book <ArrowRight size={16} /></Link>
              <BuyButton variant="ghost" />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
