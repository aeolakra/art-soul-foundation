"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { IconBadge } from "@/components/IconBadge";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { programs } from "@/data/home";

export function ProgramsCarousel() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    const node = scrollerRef.current;
    if (!node) return;
    const amount = Math.min(node.clientWidth * 0.82, 620);
    node.scrollBy({ left: direction === "left" ? -amount : amount, behavior: "smooth" });
  };

  return (
    <div className="min-w-0 lg:grid lg:grid-cols-[190px_minmax(0,1fr)] lg:items-start lg:gap-3">
      <FadeIn className="max-w-md lg:max-w-none">
        <div>
          <SectionLabel>Our Programs</SectionLabel>
          <h2 className="font-display max-w-xl text-4xl font-semibold leading-none text-[var(--charcoal)] lg:text-[2.05rem]">
            Programs That Create Possibilities
          </h2>
          <p className="mt-4 text-sm leading-6 text-[var(--muted)] lg:text-[0.82rem] lg:leading-6">
            Each program supports children and communities through care, creativity, education, and
            meaningful participation.
          </p>
        </div>
        <a
          href="#programs"
          className="mt-5 inline-flex min-h-9 items-center gap-3 rounded-full border border-[var(--line)] bg-[var(--site-surface-strong)] px-4 text-[0.72rem] font-extrabold text-[var(--muted)] transition hover:border-[var(--gold)] hover:text-[var(--forest)] focus-visible:outline focus-visible:outline-2"
        >
          Explore All Programs
          <ArrowRight size={15} aria-hidden="true" />
        </a>
        <div className="mt-4 flex gap-2">
          <button
            type="button"
            aria-label="Scroll programs left"
            onClick={() => scroll("left")}
            className="theme-control-button grid h-9 w-9 place-items-center rounded-full border focus-visible:outline focus-visible:outline-2"
          >
            <ArrowLeft size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Scroll programs right"
            onClick={() => scroll("right")}
            className="theme-control-button grid h-9 w-9 place-items-center rounded-full border focus-visible:outline focus-visible:outline-2"
          >
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      </FadeIn>

      <FadeIn className="program-card-window min-w-0 xl:justify-self-start" delay={0.08}>
        <div
          ref={scrollerRef}
          tabIndex={0}
          aria-label="Horizontally scrollable program cards"
          className="program-card-strip mt-8 flex snap-x items-start gap-4 overflow-x-auto pb-3 pr-3 [scrollbar-color:var(--gold)_transparent] [scrollbar-width:thin] lg:mt-0 xl:pr-0"
        >
          {programs.map((program, index) => (
            <article
              key={program.title}
              className="program-mini-card theme-tile group relative h-[268px] w-[176px] shrink-0 snap-start overflow-hidden rounded-lg border transition duration-300 hover:-translate-y-1 md:h-[260px] md:w-[198px] xl:w-[206px]"
            >
              <div className="relative h-[108px] overflow-hidden md:h-[116px]">
                <Image
                  src="/images/ArtHero.png"
                  alt=""
                  fill
                  sizes="(max-width: 768px) 176px, (max-width: 1280px) 198px, 206px"
                  className="object-cover transition duration-500 group-hover:scale-[1.04]"
                  style={{ objectPosition: program.imagePosition }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/34 via-black/4 to-transparent" />
                <div className="theme-image-tint" aria-hidden="true" />
              </div>
              <IconBadge
                name={program.icon}
                tone={index % 3 === 0 ? "forest" : index % 3 === 1 ? "gold" : "terracotta"}
                size="sm"
                className="program-card-badge absolute left-4 top-[88px] z-10 md:top-[96px]"
              />
              <div className="px-4 pb-3 pt-7">
                <h3 className="font-display text-lg font-semibold leading-tight text-[var(--charcoal)]">
                  {program.title}
                </h3>
                <p className="program-card-description mt-2 text-[0.68rem] font-medium leading-5 text-[var(--muted)]">
                  {program.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </FadeIn>
    </div>
  );
}
