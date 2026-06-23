"use client";

import { Heart, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { navLinks } from "@/data/home";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { useTheme } from "@/components/theme/ThemeProvider";
import { ButtonLink } from "./ui/ButtonLink";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isDark } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`site-header fixed inset-x-0 top-0 z-50 transition duration-300 ${
        scrolled
          ? isDark
            ? "border-b border-[#d4a853]/18 bg-[rgba(8,20,15,0.84)] shadow-lg shadow-black/20 backdrop-blur-xl"
            : "border-b border-white/10 bg-[rgba(15,42,32,0.78)] shadow-lg shadow-black/10 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="section-shell flex min-h-[82px] items-center justify-between gap-5 py-3 text-white">
        <Link href="/" className="flex items-center gap-3 focus-visible:outline focus-visible:outline-2">
          <span className="grid h-12 w-12 place-items-center rounded-full border border-[#e8d2a7]/60 bg-white/10">
            <Heart size={22} className="text-[#e8d2a7]" strokeWidth={1.6} aria-hidden="true" />
          </span>
          <span className="w-[154px] leading-none">
            <span className="font-display block text-xl font-bold uppercase tracking-[0.11em]">
              Art & Soul
            </span>
            <span
              aria-label="Foundation"
              className="brand-foundation-line font-display mt-1 block w-full font-bold uppercase text-white"
            >
              Foundation
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-bold lg:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="nav-link relative text-white/88 transition hover:text-white focus-visible:outline focus-visible:outline-2"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <ButtonLink href="#support" variant="light">
            Donate Now
          </ButtonLink>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle compact />
          <button
            type="button"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur transition hover:bg-white/20 focus-visible:outline focus-visible:outline-2"
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="lg:hidden">
          <div
            className={`section-shell mb-4 rounded-lg border p-4 text-white shadow-2xl ${
              isDark
                ? "border-[#d4a853]/18 bg-[rgba(8,20,15,0.96)]"
                : "border-white/12 bg-[rgba(15,42,32,0.96)]"
            }`}
          >
            <nav className="grid gap-1" aria-label="Mobile primary">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-md px-3 py-3 text-sm font-bold text-white/88 transition hover:bg-white/8 hover:text-white focus-visible:outline focus-visible:outline-2"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <ButtonLink href="#support" variant="light" className="mt-3 w-full" icon={<Heart size={17} />}>
              Donate Now
            </ButtonLink>
          </div>
        </div>
      ) : null}
    </header>
  );
}
