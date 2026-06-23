import { FadeIn } from "@/components/ui/FadeIn";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ecosystemItems } from "@/data/home";

function EcosystemIcon({ name }: { name: string }) {
  if (name === "book") {
    return (
      <path d="M2 4c4-2 7-1 10 2v15c-3-3-6-4-10-2V4Zm10 2c3-3 6-4 10-2v15c-4-2-7-1-10 2V6Z" />
    );
  }

  if (name === "sprout") {
    return <path d="M12 22V9M12 12C7 11 4 8 3 3c6 1 9 4 9 9Zm0 4c6-1 9-4 10-10-6 1-9 4-10 10Z" />;
  }

  if (name === "palette") {
    return (
      <>
        <path d="M12 3a9 9 0 0 0 0 18h2.2a2.8 2.8 0 0 0 2.1-4.6 2 2 0 0 1 1.5-3.4H19a4 4 0 0 0 4-4c0-3.3-4.7-6-11-6Z" />
        <path d="M7.5 10h.1M10.5 6.8h.1M15 7.2h.1" />
      </>
    );
  }

  if (name === "leaf") {
    return <path d="M4 20c10 0 16-6 16-16C10 4 4 10 4 20Zm0 0 10-10" />;
  }

  if (name === "users") {
    return (
      <>
        <path d="M9 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm6 8c-1-4-3-6-6-6s-5 2-6 6" />
        <path d="M17 12a3 3 0 1 0 0-6M15 15c3 0 5 2 6 5" />
      </>
    );
  }

  if (name === "sparkles") {
    return <path d="M12 2l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6Zm7 13 1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3Z" />;
  }

  if (name === "handshake") {
    return <path d="M4 13l4-4 5 5 2-2 5 5-4 4-4-4-2 2-6-6Zm4-4 3-3 4 4m-1 1 3-3 3 3" />;
  }

  return <path d="M12 21S3 15 3 9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6-9 12-9 12Z" />;
}

export function EcosystemDiagram() {
  const center = 240;
  const radius = 150;

  return (
    <section
      id="ecosystem"
      className="theme-section relative scroll-mt-[88px] overflow-hidden py-20 md:scroll-mt-[96px] md:py-24"
      aria-labelledby="ecosystem-heading"
    >
      <div className="section-shell">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <SectionLabel className="text-center">Impact</SectionLabel>
          <h2 id="ecosystem-heading" className="section-heading">
            A living circle of care.
          </h2>
        </FadeIn>

        <FadeIn className="ecosystem-diagram-shell mx-auto mt-12" staggerIndex={1}>
          <svg className="ecosystem-svg" viewBox="0 0 480 480" role="img" aria-labelledby="ecosystem-svg-title">
            <title id="ecosystem-svg-title">Art and Soul impact ecosystem orbit diagram</title>
            <g className="ecosystem-orbital-ring">
              {ecosystemItems.map((item, index) => {
                const angle = (index / ecosystemItems.length) * Math.PI * 2 - Math.PI / 2;
                const x = center + Math.cos(angle) * radius;
                const y = center + Math.sin(angle) * radius;

                return (
                  <g key={item.label} className="ecosystem-node">
                    <line className="ecosystem-spoke" x1={center} y1={center} x2={x} y2={y} />
                    <g className="ecosystem-pill-anchor" transform={`translate(${x} ${y})`}>
                      <g className="ecosystem-pill-counter">
                        <g className="ecosystem-pill-inner">
                          <rect x="-76" y="-20" width="152" height="40" rx="20" />
                          <g className="ecosystem-pill-icon" transform="translate(-57 -9)">
                            <EcosystemIcon name={item.icon} />
                          </g>
                          <text x="-32" y="5">
                            {item.label}
                          </text>
                        </g>
                      </g>
                    </g>
                  </g>
                );
              })}
            </g>
            <circle className="ecosystem-center-orb" cx={center} cy={center} r="58" />
            <text className="ecosystem-center-text" x={center} y={center + 7}>
              A&amp;S
            </text>
          </svg>
        </FadeIn>

        <FadeIn className="mx-auto mt-9 max-w-xl text-center" staggerIndex={2}>
          <p className="body-copy">
            An interconnected ecosystem where care, creativity and community create lasting change.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
