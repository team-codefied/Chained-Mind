import Link from "next/link";
import type { Metadata } from "next";
import { Brain, Scale, BookOpen, Compass } from "lucide-react";
import { Hero } from "@/components/Hero";
import { Reveal } from "@/components/Reveal";
import { CircuitBackground } from "@/components/Graphics";
import { BookShowcase } from "@/components/BookShowcase";
import { Journey } from "@/components/Journey";
import { QuoteBand } from "@/components/QuoteBand";
import { ChapterMarquee } from "@/components/ChapterMarquee";
import { BuyButton } from "@/components/BuyButton";
import { ReachOut } from "@/components/ReachOut";

export const metadata: Metadata = {
  title: { absolute: "Michael Oleniacz | Author of CHAINED MIND: Manipulated Under Pressure" },
  description:
    "Some chains are invisible. Explore CHAINED MIND, the personal memoir by Michael Oleniacz about struggle, addiction, psychological challenges and the road through incarceration.",
};

const THEMES = [
  { icon: Brain, title: "The Human Mind", text: "Psychological struggles and personal experiences." },
  { icon: Scale, title: "Life Challenges", text: "The impact of choices and difficult circumstances." },
  { icon: BookOpen, title: "Personal Story", text: "A first-person account of real-life experiences." },
  { icon: Compass, title: "Moving Forward", text: "Persistence through difficult chapters of life." },
];

export default function Home() {
  return (
    <>
      <Hero />
      <BookShowcase />

      <section className="relative overflow-hidden py-28">
        <CircuitBackground className="opacity-40" />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <Reveal>
            <p className="eyebrow mb-4">About the Author</p>
            <h2 className="display text-4xl sm:text-5xl">Meet Michael Oleniacz</h2>
            <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-ivory/75">
              Every life has a story. Some are shaped by difficult choices, unexpected turns, and experiences that leave a lasting impact. Michael Oleniacz
              brings his personal experiences to the page through an honest and unfiltered storytelling approach. His debut book, CHAINED MIND, offers
              readers a glimpse into his journey.
            </p>
            <Link href="/about" className="btn btn-ghost mt-10">Read Michael&rsquo;s Story</Link>
          </Reveal>
        </div>
      </section>

      <Journey />

      <QuoteBand quote="Every experience leaves a mark. Every story deserves a voice." cite="Michael Oleniacz" />

      <section className="bg-midnight py-28">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="mb-16 text-center">
            <p className="eyebrow mb-4">Themes</p>
            <h2 className="display text-4xl sm:text-5xl">What the Book Explores</h2>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {THEMES.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.1}>
                <div className="group h-full border border-steel/25 bg-navy/60 p-8 transition duration-500 hover:-translate-y-2 hover:border-steel hover:bg-teal/50">
                  <Icon className="mb-6 text-steel transition-transform duration-500 group-hover:scale-110" size={34} strokeWidth={1.4} />
                  <h3 className="text-xl font-semibold">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ivory/65">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ChapterMarquee />
      <ReachOut />

      <section className="grain relative overflow-hidden bg-gradient-to-br from-teal to-navy py-32 text-center">
        <Reveal className="relative z-10 mx-auto max-w-3xl px-6">
          <h2 className="display text-4xl sm:text-6xl">Every Story Deserves to Be Heard.</h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-ivory/75">Explore the experiences behind CHAINED MIND and discover Michael&rsquo;s story.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href="/books" className="btn btn-solid">Explore the Book</Link>
            <BuyButton variant="ghost" />
          </div>
        </Reveal>
      </section>
    </>
  );
}
