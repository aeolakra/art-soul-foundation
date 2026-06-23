import { FadeIn } from "@/components/ui/FadeIn";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { programs } from "@/data/home";

function ProgramIllustration({ title }: { title: string }) {
  if (title === "Education Support") {
    return (
      <svg viewBox="0 0 220 180" aria-hidden="true">
        <path d="M38 45c29-12 53-8 72 10v91c-20-19-44-23-72-11V45Z" />
        <path d="M110 55c20-18 45-22 72-10v90c-27-12-52-8-72 11V55Z" />
        <path d="M58 70c14-3 25-1 36 6M58 94c14-3 25-1 36 6M126 76c12-7 24-9 38-6M126 100c12-7 24-9 38-6" />
      </svg>
    );
  }

  if (title === "Life Skills & Leadership") {
    return (
      <svg viewBox="0 0 220 180" aria-hidden="true">
        <path d="M46 132c20-43 50-70 92-83" />
        <path d="M121 43h29v29" />
        <path d="M92 126a20 20 0 1 0 0-40 20 20 0 0 0 0 40Z" />
        <path d="M61 148c8-18 18-26 31-26s24 8 32 26" />
      </svg>
    );
  }

  if (title === "Community Initiatives") {
    return (
      <svg viewBox="0 0 220 180" aria-hidden="true">
        <circle cx="82" cy="90" r="43" />
        <circle cx="138" cy="90" r="43" />
        <path d="M110 55c15 8 24 20 28 35-4 15-13 27-28 35-15-8-24-20-28-35 4-15 13-27 28-35Z" />
      </svg>
    );
  }

  if (title === "Little Earth Makers") {
    return (
      <svg viewBox="0 0 220 180" aria-hidden="true">
        <path d="M110 144V81" />
        <path d="M110 99c-28-3-45-20-49-51 32 3 49 20 49 51Z" />
        <path d="M110 113c30-3 47-20 51-52-32 3-49 20-51 52Z" />
        <path d="M63 145h94" />
      </svg>
    );
  }

  if (title === "Health & Wellness Outreach") {
    return (
      <svg viewBox="0 0 220 180" aria-hidden="true">
        <path d="M110 143S47 105 47 67c0-22 27-35 45-18l18 17 18-17c18-17 45-4 45 18 0 38-63 76-63 76Z" />
        <path d="M56 93h32l10-20 21 43 12-23h33" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 220 180" aria-hidden="true">
      <circle cx="82" cy="86" r="42" />
      <circle cx="128" cy="92" r="42" />
      <path d="M48 132c35-7 67-22 96-45" />
      <path d="M75 54c35 4 63 18 85 42" />
    </svg>
  );
}

export function ProgramsCarousel() {
  return (
    <section
      id="programs"
      className="theme-section-alt relative scroll-mt-[88px] overflow-hidden py-20 md:scroll-mt-[96px] md:py-24"
    >
      <div className="floral-outline floral-outline-programs" aria-hidden="true" />
      <div className="section-shell relative z-10">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <SectionLabel className="text-center">Programs</SectionLabel>
          <h2 className="section-heading">Programs That Create Possibilities</h2>
          <p className="body-copy mx-auto mt-5 max-w-2xl">
            Each program supports children and communities through care, creativity, education, and
            meaningful participation.
          </p>
        </FadeIn>

        <div className="program-feature-list mt-14">
          {programs.map((program, index) => {
            const reversed = index % 2 === 1;

            return (
              <FadeIn
                key={program.title}
                staggerIndex={index}
                className={`program-feature-reveal ${reversed ? "is-reversed" : ""}`}
              >
                <article className={`program-feature-row ${reversed ? "is-reversed" : ""}`}>
                  <div
                    className={`program-visual-block ${
                      index % 2 === 0 ? "tone-terracotta" : "tone-sage"
                    }`}
                  >
                    <div className="program-illustration">
                      <ProgramIllustration title={program.title} />
                    </div>
                  </div>
                  <div className="program-feature-copy">
                    <span className="program-tag">Program</span>
                    <h3>{program.title}</h3>
                    <p>{program.description}</p>
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
