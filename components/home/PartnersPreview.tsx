import { SectionLabel } from "@/components/ui/SectionLabel";
import { partners } from "@/data/home";

export function PartnersPreview() {
  const marqueePartners = [...partners, ...partners];

  return (
    <section
      id="partners"
      className="partners-marquee-section theme-band scroll-mt-[88px] border-y border-[var(--line)] py-7 md:scroll-mt-[96px]"
    >
      <div className="mx-auto w-full overflow-hidden">
        <SectionLabel className="mb-4 text-center">Built together with people who care</SectionLabel>
        <div className="partner-marquee" aria-label="Partner organizations">
          <div className="partner-marquee-track">
            {marqueePartners.map((partner, index) => (
              <span key={`${partner}-${index}`} className="partner-pill">
                {partner}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
