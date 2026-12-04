"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { BuyButton } from "./BuyButton";

const STATS = [
  ["13", "Chapters"],
  ["2", "Countries"],
  ["1", "Honest first-person story"],
];

export function BookShowcase() {
  return (
    <section className="relative overflow-hidden bg-ivory py-28 text-midnight">
      <div aria-hidden className="absolute -left-40 top-0 h-full w-[60%] -skew-x-12 bg-gradient-to-r from-steel/15 to-transparent" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-20 px-6 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div
          className="mx-auto [perspective:1400px]"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="relative w-60 sm:w-72"
            animate={{ rotateY: [-24, -14, -24] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformStyle: "preserve-3d" }}
          >
            <Image
              src="/images/chained-mind-cover.jpg"
              alt="CHAINED MIND by Michael Oleniacz, shown as a hardcover book"
              width={1323}
              height={2000}
              sizes="288px"
              className="book-3d w-full"
            />
            <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/40 to-transparent" />
          </motion.div>
          <div aria-hidden className="mx-auto mt-10 h-4 w-56 rounded-[50%] bg-midnight/25 blur-xl" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-xs font-medium uppercase tracking-[0.32em] text-teal">The Book</p>
          <h2 className="display mt-4 text-4xl sm:text-6xl">CHAINED MIND</h2>
          <p className="mt-3 text-xl italic text-teal">Manipulated Under Pressure</p>
          <div className="my-8 h-px w-24 bg-teal/50" />
          <p className="max-w-lg text-lg leading-relaxed text-midnight/80">
            A raw and personal memoir exploring the experiences, choices, and challenges that shaped one man&rsquo;s life. Told in his own voice, from a small
            village in Poland to the streets of New York, and through the American correctional system.
          </p>
          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-y border-midnight/15 py-8">
            {STATS.map(([n, l]) => (
              <div key={l}>
                <dt className="text-4xl font-bold text-teal sm:text-5xl">{n}</dt>
                <dd className="mt-2 text-xs uppercase leading-snug tracking-[0.15em] text-midnight/65">{l}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/books" className="btn border-midnight bg-midnight text-ivory hover:bg-teal">
            Discover the Book <ArrowRight size={16} />
          </Link>
          <BuyButton variant="light" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
