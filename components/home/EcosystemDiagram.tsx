import { IconBadge } from "@/components/IconBadge";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ecosystemItems } from "@/data/home";
import type { CSSProperties } from "react";

const orbitAngles = {
  top: -90,
  topRight: -30,
  right: 30,
  bottom: 90,
  bottomLeft: 150,
  left: 210
} as const;

export function EcosystemDiagram() {
  return (
    <FadeIn className="relative min-w-0 overflow-visible text-center xl:border-l xl:border-[var(--line)] xl:pl-7">
      <div className="flex justify-center">
        <SectionLabel>Our Impact Ecosystem</SectionLabel>
      </div>
      <h2 className="sr-only">A living circle of care.</h2>

      <div className="relative mx-auto mt-2 aspect-square w-full max-w-[335px]">
        <div
          className="ecosystem-ring absolute inset-[15%] rounded-full border border-dashed border-[rgba(200,155,67,0.58)]"
          aria-hidden="true"
        />
        <div
          className="ecosystem-ring-slow absolute inset-[29%] rounded-full border border-[rgba(23,59,42,0.14)]"
          aria-hidden="true"
        />
        <div className="ecosystem-center absolute left-1/2 top-1/2 grid h-[36%] w-[36%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[var(--forest)] p-4 text-center text-white shadow-[0_20px_60px_rgba(23,59,42,0.24)]">
          <p className="max-w-[92px] text-[0.62rem] font-extrabold uppercase leading-4 tracking-[0.14em] text-[#e8d2a7]">
            Thriving Communities
          </p>
          <p className="font-display mt-1 text-xl font-semibold leading-none">Brighter Futures</p>
        </div>

        <div className="ecosystem-orbit absolute inset-[4%]">
          {ecosystemItems.map((item) => {
            const angle = orbitAngles[item.position];
            const style = {
              "--orbit-angle": `${angle}deg`,
              "--orbit-counter-angle": `${-angle}deg`
            } as CSSProperties;

            return (
              <div
                key={item.label}
                className="ecosystem-orbit-node absolute left-1/2 top-1/2 text-center"
                style={style}
              >
                <div className="ecosystem-orbit-card flex flex-col items-center gap-1.5">
                  <IconBadge
                    name={item.icon}
                    tone="gold"
                    size="sm"
                    className="bg-[var(--ivory)]"
                  />
                  <span className="ecosystem-orbit-label text-[0.66rem] font-bold leading-4 text-[var(--muted)]">
                    {item.label}
                  </span>
                </div>
              </div>
            );
          })}
            </div>
      </div>
      <p className="mx-auto mt-2 max-w-[280px] text-[0.72rem] leading-5 text-[var(--muted)]">
        An interconnected ecosystem where care, creativity and community create lasting change.
      </p>
    </FadeIn>
  );
}
