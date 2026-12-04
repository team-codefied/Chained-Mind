import { ChainLinks } from "./Graphics";
import { Reveal } from "./Reveal";

export function QuoteBand({ quote, cite }: { quote: string; cite?: string }) {
  return (
    <section className="grain relative overflow-hidden bg-gradient-to-br from-teal via-teal to-navy py-28">
      <ChainLinks count={4} className="absolute -top-6 left-[8%] hidden opacity-60 md:flex" />
      <ChainLinks count={5} className="absolute -top-6 right-[8%] hidden opacity-60 md:flex" />
      <Reveal className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <span aria-hidden className="block text-8xl font-bold leading-none text-steel/60">&ldquo;</span>
        <blockquote className="-mt-6 text-3xl font-light italic leading-snug sm:text-5xl">{quote}</blockquote>
        {cite && <p className="eyebrow mt-8">{cite}</p>}
      </Reveal>
    </section>
  );
}
