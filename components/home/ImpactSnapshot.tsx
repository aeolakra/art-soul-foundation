import Link from "next/link";
import { Handshake, Paintbrush, School, Smile, Sprout, Users } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { impactSnapshot } from "@/data/home";

const impactIcons = {
  smile: Smile,
  school: School,
  paintbrush: Paintbrush,
  sprout: Sprout,
  handshake: Handshake,
  users: Users
};

export function ImpactSnapshot() {
  return (
    <section
      id="impact"
      className="forest-panel relative scroll-mt-[88px] overflow-hidden py-7 text-white md:scroll-mt-[96px] md:py-8"
    >
      <div
        className="floral-outline absolute right-[-78px] top-1/2 hidden -translate-y-1/2 rotate-[18deg] opacity-[0.18] lg:block"
        aria-hidden="true"
      />
      <div className="section-shell relative z-10">
        <FadeIn className="text-center">
          <p className="text-[0.76rem] font-extrabold uppercase tracking-[0.22em] text-[#f1e4ca]">
            Our Impact <span className="tracking-[0.08em]">(so far)</span>
          </p>
        </FadeIn>

        <div className="mt-8 grid grid-cols-2 gap-y-7 sm:grid-cols-3 lg:grid-cols-6 lg:gap-y-0">
          {impactSnapshot.map((item, index) => (
            <FadeIn
              key={item.label}
              delay={index * 0.04}
              className="flex h-full flex-col items-center px-3 text-center lg:border-l lg:border-[rgba(241,228,202,0.24)] lg:first:border-l-0"
            >
              {(() => {
                const Icon = impactIcons[item.icon];

                return (
                  <>
                    <span className="relative grid h-[3.25rem] w-[3.25rem] place-items-center text-[#d8b76c] md:h-[3.75rem] md:w-[3.75rem]">
                      <span
                        className="absolute inset-0 rounded-full border border-[#d8b76c]/16"
                        aria-hidden="true"
                      />
                      <Icon size={34} strokeWidth={1.55} aria-hidden="true" />
                    </span>
                    <strong className="mt-2.5 text-3xl font-extrabold leading-none tracking-[-0.02em] text-white md:text-[2.1rem]">
                      {item.value}
                    </strong>
                    <span className="mt-2 text-xs font-extrabold leading-tight text-[#f4ead8]/92 md:text-sm">
                      {item.label}
                    </span>
                  </>
                );
              })()}
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.26} className="mt-8 flex justify-center">
          <Link
            href="#stories"
            className="rounded-md border border-white/10 bg-white/18 px-5 py-1.5 text-xs font-extrabold text-white/88 shadow-sm backdrop-blur transition hover:bg-white/26 focus-visible:outline focus-visible:outline-2"
          >
            See More Impact
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
