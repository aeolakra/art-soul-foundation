import { EcosystemDiagram } from "./EcosystemDiagram";
import { ProgramsCarousel } from "./ProgramsCarousel";

export function ProgramsEcosystemSection() {
  return (
    <section
      id="programs"
      className="theme-section-alt relative overflow-hidden border-y border-[var(--line)] py-7 md:py-8"
    >
      <div className="floral-outline floral-outline-programs" aria-hidden="true" />
      <div className="relative z-10 mx-auto grid w-[min(1360px,calc(100%_-_32px))] gap-8 xl:grid-cols-[minmax(0,1fr)_340px] xl:items-center">
        <ProgramsCarousel />
        <EcosystemDiagram />
      </div>
    </section>
  );
}
