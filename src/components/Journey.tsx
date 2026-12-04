"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { MapPin, Music, Building2, Brain, Lock, PenLine } from "lucide-react";

const STEPS = [
  { icon: MapPin, place: "Kolbuszowa & Trzesówka, Poland", title: "Where it began", text: "Born in Kolbuszowa, Michael spent his early years in the small village of Trzesówka." },
  { icon: Music, place: "Early years", title: "Music comes first", text: "He began studying music as a child, with clarinet as his main instrument, alongside saxophone and piano." },
  { icon: Building2, place: "New York", title: "A new city", text: "After moving to New York with his family, he explored music production, creating beats and working with aspiring artists." },
  { icon: Brain, place: "Difficult choices", title: "Shaped by struggle", text: "Addiction, psychological struggles and relationships profoundly shaped his perspective." },
  { icon: Lock, place: "The system", title: "Incarceration", text: "Experiences inside the American correctional system became a defining chapter of his life." },
  { icon: PenLine, place: "Today", title: "Putting it into words", text: "CHAINED MIND is his unfiltered first-person account, so readers can understand the story behind the person." },
];

export function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-navy to-midnight py-28">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-20 text-center">
          <p className="eyebrow mb-4">The Journey</p>
          <h2 className="display text-4xl sm:text-5xl">From a village in Poland to the pages of a book</h2>
        </div>
        <div ref={ref} className="relative">
          <div aria-hidden className="absolute bottom-0 left-5 top-0 w-px bg-steel/20 md:left-1/2" />
          <motion.div aria-hidden style={{ scaleY, transformOrigin: "top" }} className="absolute bottom-0 left-5 top-0 w-px bg-gradient-to-b from-ivory via-steel to-steel md:left-1/2" />
          <ol className="space-y-14">
            {STEPS.map(({ icon: Icon, place, title, text }, i) => {
              const left = i % 2 === 0;
              return (
                <motion.li
                  key={title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className="relative grid pl-16 md:grid-cols-2 md:gap-24 md:pl-0"
                >
                  <span className="absolute left-0 top-0 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-steel bg-midnight text-steel md:left-1/2 md:-translate-x-1/2">
                    <Icon size={18} strokeWidth={1.6} />
                  </span>
                  <div className={`${left ? "md:col-start-1 md:text-right" : "md:col-start-2"}`}>
                    <p className="eyebrow mb-2">{place}</p>
                    <h3 className="text-2xl font-semibold">{title}</h3>
                    <p className="mt-3 leading-relaxed text-ivory/70">{text}</p>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
