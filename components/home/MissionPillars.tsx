import { ArrowRight } from "lucide-react";
import type { CSSProperties } from "react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { pillars } from "@/data/home";

const missionAccents = [
  {
    label: "Create",
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M12 35c5-2 8-5 10-10l12-12a5 5 0 0 1 7 7L29 32c-5 2-8 5-10 10H9c0-3 1-5 3-7Z" />
        <path d="M29 16l3 3" />
      </svg>
    )
  },
  {
    label: "Grow",
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M24 39V20" />
        <path d="M24 24c-8-1-13-6-14-15 9 1 14 6 14 15Z" />
        <path d="M24 29c8-1 13-6 14-15-9 1-14 6-14 15Z" />
      </svg>
    )
  },
  {
    label: "Connect",
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M17 25a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z" />
        <path d="M31 37a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z" />
        <path d="M22 22l4 4" />
      </svg>
    )
  }
];

export function MissionPillars() {
  return (
    <>
      <section
        id="mission"
        className="theme-section relative scroll-mt-[88px] overflow-hidden py-20 md:scroll-mt-[96px] md:py-24"
      >
        <div className="botanical-corner -left-4 top-16 h-28 w-40 rotate-12" aria-hidden="true" />
        <div className="section-shell relative z-10 grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <FadeIn className="mission-editorial-copy">
            <svg className="mission-quote-mark" viewBox="0 0 92 72" aria-hidden="true">
              <path d="M28 4C13 14 6 28 6 46c0 13 7 22 19 22 10 0 18-7 18-17 0-9-6-15-15-15-2 0-4 0-6 1 1-10 6-19 17-27L28 4Zm48 0C61 14 54 28 54 46c0 13 7 22 19 22 10 0 18-7 18-17 0-9-6-15-15-15-2 0-4 0-6 1 1-10 6-19 17-27L76 4Z" />
            </svg>
            <SectionLabel>Mission</SectionLabel>
            <h2 className="section-heading max-w-3xl">
              A foundation built on love, creativity, and community.
            </h2>
            <p className="body-copy mt-6 max-w-2xl">
              We believe every child and community deserves the opportunity to dream, create, and
              thrive. Through holistic programs and collaborative partnerships, Art & Soul Foundation
              cultivates spaces where people and possibilities flourish.
            </p>
            <a href="#programs" className="editorial-link mt-8">
              <span>Learn More About Us</span>
              <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
            </a>
          </FadeIn>

          <FadeIn className="mission-accent-panel" staggerIndex={1}>
            <div className="mission-accent-rule" aria-hidden="true" />
            <p className="mission-pullquote font-display">
              Care becomes visible when children have room to make, wonder, and belong.
            </p>
            <div className="mission-accent-icons">
              {missionAccents.map((item, index) => (
                <div
                  key={item.label}
                  className="mission-accent-item"
                  style={{ "--stagger-index": index } as CSSProperties}
                >
                  <span className="mission-accent-icon">{item.icon}</span>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="theme-section-alt relative overflow-hidden py-20 md:py-24" aria-labelledby="pillars-heading">
        <div className="section-shell">
          <FadeIn className="mx-auto max-w-2xl text-center">
            <SectionLabel className="justify-center">Pillars</SectionLabel>
            <h2 id="pillars-heading" className="section-heading">
              Educate, empower, and engage.
            </h2>
          </FadeIn>

          <div className="pillar-chapters mt-16">
            {pillars.map((pillar, index) => (
              <FadeIn key={pillar.title} staggerIndex={index} className="pillar-reveal">
                <article className="pillar-chapter">
                  <span className="pillar-number" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="pillar-content">
                    <h3>{pillar.title}</h3>
                    <p>{pillar.description}</p>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
