import { CircuitBackground, GlowOrbs } from "./Graphics";

export function PageHero({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <section className="grain relative isolate overflow-hidden bg-gradient-to-b from-midnight to-navy pb-20 pt-44">
      <GlowOrbs />
      <CircuitBackground className="opacity-60" />
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <p className="eyebrow mb-5">{eyebrow}</p>
        <h1 className="display text-5xl sm:text-6xl">{title}</h1>
        {subtitle && <p className="mt-6 text-xl italic text-steel">{subtitle}</p>}
      </div>
    </section>
  );
}
