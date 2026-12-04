"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV } from "@/lib/site";
import { SocialLinks } from "./SocialLinks";

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open ? "bg-midnight/90 backdrop-blur-md border-b border-steel/20" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-3" aria-label="Michael Oleniacz – Home">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/50 text-xl font-bold italic">M</span>
          <span className="hidden text-sm font-semibold tracking-[0.28em] sm:block">MICHAEL OLENIACZ</span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-10 md:flex">
          {NAV.map((n) => {
            const active = n.href === "/" ? path === "/" : path.startsWith(n.href);
            return (
              <Link
                key={n.href}
                href={n.href}
                aria-current={active ? "page" : undefined}
                className={`group relative text-xs font-medium uppercase tracking-[0.2em] transition-colors hover:text-ivory ${
                  active ? "text-ivory" : "text-ivory/65"
                }`}
              >
                {n.label}
                <span
                  className={`absolute -bottom-2 left-0 h-px bg-steel transition-all duration-300 ${
                    active ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </nav>
        <SocialLinks className="hidden md:flex" />
        <button
          className="md:hidden p-2"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav aria-label="Mobile" className="border-t border-steel/20 bg-midnight px-6 pb-8 pt-4 md:hidden">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="block border-b border-steel/10 py-4 text-sm uppercase tracking-[0.2em]">
              {n.label}
            </Link>
          ))}
          <SocialLinks className="mt-6" size={18} />
        </nav>
      )}
    </header>
  );
}
