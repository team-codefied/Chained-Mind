import Link from "next/link";
import { BookOpen, Mic, Handshake, ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";

const ITEMS = [
  { icon: BookOpen, title: "Book Inquiries", text: "Questions about CHAINED MIND, availability and orders.", subject: "Book Inquiry" },
  { icon: Mic, title: "Media & Interviews", text: "Press, podcasts and interview opportunities.", subject: "Media & Interviews" },
  { icon: Handshake, title: "Collaboration", text: "Proposals, projects and partnerships.", subject: "Collaboration" },
];

export function ReachOut() {
  return (
    <section className="bg-midnight py-28">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="mb-14 max-w-2xl">
          <p className="eyebrow mb-4">Get in Touch</p>
          <h2 className="display text-4xl sm:text-5xl">Every conversation begins with a connection.</h2>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-3">
          {ITEMS.map(({ icon: Icon, title, text, subject }, i) => (
            <Reveal key={title} delay={i * 0.1}>
              <Link
                href={`/contact?subject=${encodeURIComponent(subject)}`}
                className="group relative flex h-full flex-col overflow-hidden border border-steel/25 bg-navy p-8 transition duration-500 hover:border-steel"
              >
                <span aria-hidden className="absolute inset-x-0 bottom-0 h-0 bg-teal/60 transition-all duration-500 group-hover:h-full" />
                <Icon className="relative text-steel" size={32} strokeWidth={1.4} />
                <h3 className="relative mt-8 text-xl font-semibold">{title}</h3>
                <p className="relative mt-3 flex-1 text-sm leading-relaxed text-ivory/65">{text}</p>
                <span className="relative mt-8 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-ivory/80">
                  Write to Michael <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
