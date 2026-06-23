import { ArrowRight, HeartHandshake } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { FadeIn } from "@/components/ui/FadeIn";

export function SupportCta() {
  return (
    <section id="support" className="forest-panel relative overflow-hidden py-20 text-white">
      <div className="botanical-corner left-12 top-14 h-24 w-36" aria-hidden="true" />
      <div className="section-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <FadeIn>
          <div className="grid h-20 w-20 place-items-center rounded-full bg-[#f7ead5] text-[var(--gold)] shadow-[0_20px_55px_rgba(0,0,0,0.18)]">
            <HeartHandshake size={36} strokeWidth={1.5} aria-hidden="true" />
          </div>
          <h2 className="font-display mt-7 max-w-xl text-5xl font-semibold leading-none md:text-6xl">
            Help a child learn, create, and belong.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-8 text-white/72">
            Your support helps nurture creativity, empower communities, and build a more
            compassionate world.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#support" variant="gold" icon={<HeartHandshake size={18} aria-hidden="true" />}>
              Support the Work
            </ButtonLink>
            <ButtonLink href="#footer" variant="light" icon={<ArrowRight size={18} aria-hidden="true" />}>
              Other Ways to Give
            </ButtonLink>
          </div>
        </FadeIn>

        <FadeIn delay={0.08} className="relative min-h-[360px] overflow-hidden rounded-lg border border-white/12">
          <Image
            src="/images/ArtHero.png"
            alt="Children taking part in a creative learning activity"
            fill
            sizes="(max-width: 1024px) 100vw, 560px"
            className="object-cover"
            style={{ objectPosition: "72% 48%" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[rgba(15,42,32,0.68)] to-transparent" />
        </FadeIn>
      </div>
    </section>
  );
}
