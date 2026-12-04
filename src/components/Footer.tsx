import Link from "next/link";
import Image from "next/image";
import { SocialLinks } from "./SocialLinks";
import { BUY_URL } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-steel/20 bg-midnight">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Image
              src="/images/logo.webp"
              alt="Michael Oleniacz, Author – logo"
              width={2000}
              height={667}
              className="mb-4 w-72 max-w-full [mask-image:radial-gradient(ellipse_at_center,black_55%,transparent_80%)]"
            />
            <p className="max-w-sm text-sm leading-relaxed text-ivory/65">
              Author of <em>CHAINED MIND: Manipulated Under Pressure.</em>
            </p>
          </div>
          <div>
            <h2 className="eyebrow mb-5">Explore</h2>
            <ul className="space-y-3 text-sm text-ivory/80">
              {[
                ["/", "Home"],
                ["/about", "About"],
                ["/books", "Books"],
                ["/contact", "Contact"],
              ].map(([h, l]) => (
                <li key={h}>
                  <Link href={h} className="transition-colors hover:text-steel">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="eyebrow mb-5">Get the Book</h2>
            <a href={BUY_URL} target="_blank" rel="noopener noreferrer" className="mb-8 inline-block border border-steel/50 px-4 py-2.5 text-xs uppercase tracking-[0.18em] transition hover:border-ivory hover:text-steel">Buy on Amazon ↗</a>
            <h2 className="eyebrow mb-5">Follow</h2>
            <SocialLinks />
          </div>
        </div>
        <div className="mt-14 border-t border-steel/15 pt-6 text-xs tracking-wide text-ivory/50">
          © 2026 Michael Oleniacz. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
