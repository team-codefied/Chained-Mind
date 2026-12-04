"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChainLinks, CircuitBackground, GlowOrbs, ParallaxCover } from "./Graphics";

export function Hero() {
  return (
    <section className="grain relative isolate flex min-h-screen items-center overflow-hidden bg-gradient-to-b from-midnight via-navy to-teal/60 pt-24">
      <GlowOrbs />
      <CircuitBackground />
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 px-6 py-16 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 1 }} className="eyebrow mb-6">
            Michael Oleniacz · Author
          </motion.p>
          <h1 className="display text-5xl sm:text-6xl lg:text-7xl">
            {["Some", "Chains", "Are", "Invisible."].map((w, i) => (
              <motion.span
                key={w}
                className="mr-4 inline-block"
                initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ delay: 0.3 + i * 0.18, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                {w}
              </motion.span>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.9 }}
            className="mt-8 max-w-xl text-lg leading-relaxed text-ivory/75"
          >
            Discover the story behind <strong className="font-semibold text-ivory">CHAINED MIND</strong>, a deeply personal account of life&rsquo;s
            struggles, addiction, psychological challenges, and the journey through incarceration.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.35, duration: 0.9 }} className="mt-10 flex flex-wrap gap-4">
            <Link href="/books" className="btn btn-solid">Explore the Book</Link>
            <Link href="/about" className="btn btn-ghost">Meet the Author</Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-sm"
        >
          <ChainLinks className="absolute -top-24 left-1/2 -translate-x-1/2 sm:-left-6 sm:translate-x-0" count={7} />
          <div className="absolute -inset-8 rounded-full bg-steel/20 blur-3xl" />
          <ParallaxCover>
            <Image
              src="/images/chained-mind-cover.jpg"
              alt="CHAINED MIND: Manipulated Under Pressure by Michael Oleniacz – book cover showing a chained man in blue tones"
              width={1323}
              height={2000}
              priority
              sizes="(max-width: 1024px) 80vw, 420px"
              className="relative w-full shadow-[0_40px_90px_-20px_rgba(0,0,0,0.8)] ring-1 ring-steel/30"
            />
          </ParallaxCover>
        </motion.div>
      </div>
      <motion.div aria-hidden className="absolute bottom-6 left-1/2 h-10 w-px bg-gradient-to-b from-steel to-transparent" animate={{ scaleY: [0.3, 1, 0.3] }} transition={{ duration: 2.4, repeat: Infinity }} />
    </section>
  );
}
