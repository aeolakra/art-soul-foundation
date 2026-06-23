import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { IconBadge } from "@/components/IconBadge";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { pillars } from "@/data/home";

export function MissionPillars() {
  return (
    <section id="mission" className="theme-section relative overflow-hidden py-24">
      <div className="botanical-corner -left-4 top-16 h-28 w-40 rotate-12" aria-hidden="true" />
      <div className="floral-outline floral-outline-mission" aria-hidden="true" />
      <div className="section-shell relative z-10 grid gap-12 lg:grid-cols-[0.9fr_1.7fr] lg:items-start">
        <FadeIn>
          <SectionLabel>Our Mission</SectionLabel>
          <h2 className="font-display max-w-lg text-5xl font-semibold leading-[0.98] text-[var(--charcoal)] md:text-6xl">
            A foundation built on love, creativity, and community.
          </h2>
          <p className="mt-6 max-w-md text-base leading-8 text-[var(--muted)]">
            We believe every child and community deserves the opportunity to dream, create, and
            thrive. Through holistic programs and collaborative partnerships, Art & Soul Foundation
            cultivates spaces where people and possibilities flourish.
          </p>
          <a href="#programs" className="mission-learn-link mt-8">
            <span>Learn More About Us</span>
            <span className="mission-learn-icon" aria-hidden="true">
              <ArrowRight size={16} strokeWidth={2.3} />
            </span>
          </a>
        </FadeIn>

        <div>
          <FadeIn className="mb-7 flex items-center gap-4">
            <span className="h-px w-12 bg-[var(--gold)]/55" aria-hidden="true" />
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[var(--gold)]">
                Our Pillars
              </p>
              <p className="mt-1 text-sm text-[var(--muted)]">Educate, empower, and engage.</p>
            </div>
          </FadeIn>

          <div className="grid gap-5 md:grid-cols-3">
            {pillars.map((pillar, index) => (
              <FadeIn key={pillar.title} delay={index * 0.08}>
                <article className="mission-pillar-card paper-panel group h-full overflow-hidden rounded-[1.35rem] text-center transition-all duration-500 hover:-translate-y-1">
                  <div className="relative min-h-40 overflow-hidden rounded-t-[1.25rem]">
                    <Image
                      src="/images/ArtHero.png"
                      alt=""
                      fill
                      sizes="(max-width: 768px) 100vw, 320px"
                      className="mission-pillar-image object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      style={{ objectPosition: pillar.imagePosition }}
                    />
                    <div className="mission-pillar-image-tint" aria-hidden="true" />
                  </div>
                  <div className="relative px-7 pb-8 pt-0">
                    <IconBadge
                      name={pillar.icon}
                      tone={pillar.accent}
                      size="lg"
                      className="mission-pillar-icon mx-auto -mt-8 transition-transform duration-500 group-hover:-translate-y-1"
                    />
                    <h3 className="mt-6 font-display text-2xl font-bold uppercase tracking-[0.16em] text-[var(--charcoal)]">
                      {pillar.title}
                    </h3>
                    <div className="mx-auto mt-4 h-px w-10 bg-[var(--gold)]/45" aria-hidden="true" />
                    <p className="mt-5 text-sm leading-7 text-[var(--muted)]">
                      {pillar.description}
                    </p>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
