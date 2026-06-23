import { BookOpen, HandHeart, Handshake, Heart, Leaf, Paintbrush, Sparkles, Users } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { partners } from "@/data/home";

const partnerIcons = [HandHeart, BookOpen, Paintbrush, Leaf, Users, Sparkles, Handshake, Heart];

export function PartnersPreview() {
  return (
    <section
      id="partners"
      className="theme-band scroll-mt-[88px] border-y border-[var(--line)] py-10 md:scroll-mt-[96px]"
    >
      <div className="section-shell">
        <FadeIn>
          <p className="text-center text-xs font-extrabold uppercase tracking-[0.24em] text-[var(--muted)]">
            Built together with people who care
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 md:gap-x-12">
            {partners.map((partner, index) => {
              const Icon = partnerIcons[index % partnerIcons.length];

              return (
                <div
                  key={partner}
                  className="flex min-w-[120px] items-center justify-center gap-2 text-[0.82rem] font-extrabold uppercase leading-tight tracking-[0.05em] text-[var(--muted)]"
                >
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-[var(--muted)] ring-1 ring-[var(--line)]">
                    <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span>{partner}</span>
                </div>
              );
            })}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
