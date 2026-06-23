import Image from "next/image";
import { FadeIn } from "@/components/ui/FadeIn";

export function SupportCta() {
  return (
    <section
      id="support"
      className="support-cta-section relative scroll-mt-[88px] overflow-hidden py-20 md:scroll-mt-[96px] md:py-24"
    >
      <div className="support-drift-shape support-drift-one" aria-hidden="true" />
      <div className="support-drift-shape support-drift-two" aria-hidden="true" />

      <div className="section-shell relative z-10 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <FadeIn className="support-copy">
          <h2 className="section-heading max-w-xl">Help a child learn, create, and belong.</h2>
          <p className="body-copy mt-5 max-w-xl">
            Your support helps nurture creativity, empower communities, and build a more
            compassionate world.
          </p>
          <div className="support-actions mt-8">
            <a href="#support" className="support-button-primary">
              Donate Now
            </a>
            <a href="#footer" className="support-button-secondary">
              Other Ways to Give
            </a>
          </div>
        </FadeIn>

        <FadeIn staggerIndex={1} className="support-image-wrap">
          <Image
            src="/images/ArtHero.png"
            alt="Children taking part in a creative learning activity"
            fill
            sizes="(max-width: 1024px) 100vw, 560px"
            className="object-cover"
            style={{ objectPosition: "72% 48%" }}
          />
          <div className="support-image-overlay" aria-hidden="true" />
        </FadeIn>
      </div>
    </section>
  );
}
