import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { stories } from "@/data/home";

export function StoriesSection() {
  return (
    <section
      id="stories"
      className="theme-section relative scroll-mt-[88px] overflow-hidden py-12 md:scroll-mt-[96px] md:py-14"
    >
      <div className="floral-outline floral-outline-stories" aria-hidden="true" />
      <div className="relative z-10 mx-auto w-[min(1280px,calc(100%-32px))]">
        <FadeIn className="mx-auto w-fit text-left">
          <div className="flex justify-center">
            <SectionLabel>Stories of Change</SectionLabel>
          </div>
          <h2 className="font-display text-4xl font-semibold leading-none md:text-5xl">
            Real Stories.
            <br />
            Real Impact.
          </h2>
        </FadeIn>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {stories.map((story, index) => (
            <FadeIn key={story.title} delay={index * 0.08}>
              <article className="grid h-full overflow-hidden rounded-[1rem] border border-[var(--line)] bg-[var(--site-surface-strong)] shadow-[0_16px_45px_rgba(32,32,29,0.055)] sm:grid-cols-[0.88fr_1fr] lg:min-h-[170px]">
                <div className="relative min-h-52 overflow-hidden sm:min-h-full">
                  <Image
                    src="/images/ArtHero.png"
                    alt=""
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 45vw, 215px"
                    className="object-cover"
                    style={{ objectPosition: story.imagePosition }}
                  />
                  <div className="theme-image-tint" aria-hidden="true" />
                </div>
                <div className="flex min-h-44 flex-col justify-center px-7 py-5">
                  <blockquote className="font-display text-[1.45rem] font-semibold leading-tight text-[var(--charcoal)]">
                    "{story.quote}"
                  </blockquote>
                  <p className="mt-4 text-xs font-bold text-[var(--muted)]">- {story.person}</p>
                  <p className="mt-1 text-xs font-extrabold text-[var(--muted)]">{story.tag}</p>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.22} className="mt-7 flex justify-center">
          <a
            href="#stories"
            className="inline-flex min-h-10 items-center gap-4 rounded-full border border-[var(--line)] bg-[var(--site-surface)] px-5 text-sm font-extrabold text-[var(--muted)] transition hover:border-[var(--gold)] hover:bg-[var(--site-surface-strong)] focus-visible:outline focus-visible:outline-2"
          >
            Read More Stories
            <ArrowRight size={17} className="text-[var(--gold)]" aria-hidden="true" />
          </a>
        </FadeIn>
      </div>
    </section>
  );
}
