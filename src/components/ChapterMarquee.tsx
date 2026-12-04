import { CHAPTERS } from "@/lib/site";

export function ChapterMarquee() {
  const items = [...CHAPTERS, ...CHAPTERS];
  return (
    <section aria-label="Chapters of CHAINED MIND" className="border-y border-steel/20 bg-teal/40 py-10">
      <p className="eyebrow mb-6 text-center">Inside the Book · 13 Chapters</p>
      <div className="marquee overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
        <div className="marquee-track" aria-hidden>
          {items.map((c, i) => (
            <span key={i} className="flex items-center whitespace-nowrap px-8 text-2xl font-semibold text-ivory/85 sm:text-3xl">
              <span className="mr-4 text-sm tabular-nums text-steel">{String((i % 13) + 1).padStart(2, "0")}</span>
              {c}
              <span className="ml-16 h-2 w-2 rotate-45 border border-steel" />
            </span>
          ))}
        </div>
        <ul className="sr-only">{CHAPTERS.map((c) => <li key={c}>{c}</li>)}</ul>
      </div>
    </section>
  );
}
