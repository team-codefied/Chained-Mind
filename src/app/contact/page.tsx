import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { Mail, BookOpen, Mic, Handshake, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { ContactForm } from "@/components/ContactForm";
import { CircuitBackground, GlowOrbs } from "@/components/Graphics";
import { SocialLinks } from "@/components/SocialLinks";
import { BuyButton } from "@/components/BuyButton";
import { AUTHOR_EMAIL, BUY_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Michael Oleniacz for book inquiries, media and interviews, collaboration proposals, or general messages.",
  alternates: { canonical: "/contact" },
};

const TOPICS = [
  { icon: BookOpen, t: "Book inquiries" },
  { icon: Mic, t: "Media & interviews" },
  { icon: Handshake, t: "Collaboration proposals" },
];

export default function Contact() {
  return (
    <>
      <section className="grain relative isolate overflow-hidden bg-gradient-to-b from-midnight to-navy pb-44 pt-40">
        <GlowOrbs />
        <CircuitBackground className="opacity-60" />
        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
          <p className="eyebrow mb-5">Get in Touch</p>
          <h1 className="display text-5xl sm:text-6xl">Every conversation begins with a connection.</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ivory/70">
            For book-related inquiries, media opportunities, interviews, collaboration proposals, or general messages, readers are invited to get in touch.
          </p>
        </div>
      </section>

      <section className="relative -mt-28 pb-28">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <div className="grid overflow-hidden border border-steel/30 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.7)] lg:grid-cols-[0.8fr_1.2fr]">
              <aside className="grain relative isolate overflow-hidden bg-gradient-to-br from-teal to-midnight p-10 sm:p-12">
                <CircuitBackground className="opacity-40" />
                <div className="relative z-10 flex h-full flex-col">
                  <h2 className="text-3xl font-bold tracking-tight">Let&rsquo;s talk.</h2>
                  <p className="mt-3 text-sm leading-relaxed text-ivory/70">Choose a topic on the form and send Michael a message.</p>
                  <ul className="mt-10 space-y-5">
                    {TOPICS.map(({ icon: Icon, t }) => (
                      <li key={t} className="flex items-center gap-4 text-sm">
                        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-steel/50 text-steel"><Icon size={17} strokeWidth={1.6} /></span>
                        {t}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto space-y-5 pt-12 text-sm">
                    <div className="flex items-center gap-3 border-t border-steel/25 pt-6">
                      <Mail size={17} className="text-steel" />
                      {AUTHOR_EMAIL ? <a href={`mailto:${AUTHOR_EMAIL}`} className="hover:text-steel">{AUTHOR_EMAIL}</a> : <span className="text-ivory/55">Official email coming soon</span>}
                    </div>
                    {BUY_URL && <a href={BUY_URL} target="_blank" rel="noopener noreferrer" className="block underline decoration-steel underline-offset-4 hover:text-steel">Buy CHAINED MIND on Amazon</a>}
                    <SocialLinks />
                  </div>
                </div>
              </aside>
              <div className="bg-midnight p-10 sm:p-12">
                <Suspense>
                  <ContactForm />
                </Suspense>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-steel/20 bg-teal/30 py-16">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-8 px-6 text-center sm:flex-row sm:text-left">
          <Image src="/images/chained-mind-cover.jpg" alt="CHAINED MIND book cover" width={1323} height={2000} sizes="96px" className="book-3d w-20" />
          <div className="flex-1">
            <h2 className="text-xl font-semibold">Haven&rsquo;t met the book yet?</h2>
            <p className="mt-1 text-sm text-ivory/65">Explore CHAINED MIND: Manipulated Under Pressure.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/books" className="btn btn-ghost">Explore the Book <ArrowRight size={16} /></Link>
            <BuyButton />
          </div>
        </div>
      </section>
    </>
  );
}
