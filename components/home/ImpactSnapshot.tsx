"use client";

import { useEffect, useRef, useState } from "react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { impactSnapshot } from "@/data/home";

function parseStat(value: string) {
  const target = Number.parseInt(value.replace(/\D/g, ""), 10);
  const suffix = value.replace(/\d/g, "");
  return { target, suffix };
}

function StatCell({ item, index, start }: { item: (typeof impactSnapshot)[number]; index: number; start: boolean }) {
  const { target, suffix } = parseStat(item.value);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      setCount(target);
      return;
    }

    let frame = 0;
    let startTime = 0;
    const delay = window.setTimeout(() => {
      const tick = (time: number) => {
        if (!startTime) startTime = time;
        const progress = Math.min((time - startTime) / 1500, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCount(Math.round(target * eased));
        if (progress < 1) frame = window.requestAnimationFrame(tick);
      };

      frame = window.requestAnimationFrame(tick);
    }, index * 120);

    return () => {
      window.clearTimeout(delay);
      window.cancelAnimationFrame(frame);
    };
  }, [index, start, target]);

  return (
    <div className="impact-stat-cell">
      <strong aria-label={`${item.value} ${item.label}`}>
        {count}
        {suffix}
      </strong>
      <span className="impact-stat-underline" aria-hidden="true" />
      <span>{item.label}</span>
    </div>
  );
}

export function ImpactSnapshot() {
  const gridRef = useRef<HTMLDivElement>(null);
  const [start, setStart] = useState(false);

  useEffect(() => {
    const node = gridRef.current;
    if (!node) return;

    if (!("IntersectionObserver" in window)) {
      setStart(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setStart(true);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -30% 0px", threshold: 0.35 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="impact"
      className="impact-stats-section relative scroll-mt-[88px] overflow-hidden py-20 md:scroll-mt-[96px] md:py-24"
    >
      <svg className="impact-decor impact-decor-one" viewBox="0 0 120 120" aria-hidden="true">
        <circle cx="60" cy="60" r="38" />
        <path d="M60 22v76M22 60h76" />
      </svg>
      <svg className="impact-decor impact-decor-two" viewBox="0 0 120 120" aria-hidden="true">
        <path d="M24 24h8M48 24h8M72 24h8M96 24h8M24 48h8M48 48h8M72 48h8M96 48h8M24 72h8M48 72h8M72 72h8M96 72h8M24 96h8M48 96h8M72 96h8M96 96h8" />
      </svg>
      <svg className="impact-decor impact-decor-three" viewBox="0 0 120 120" aria-hidden="true">
        <path d="M60 18c10 18 24 32 42 42-18 10-32 24-42 42-10-18-24-32-42-42 18-10 32-24 42-42Z" />
      </svg>

      <div className="section-shell relative z-10">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <SectionLabel className="text-center">Impact</SectionLabel>
          <h2 className="section-heading">Impact so far.</h2>
        </FadeIn>

        <div ref={gridRef} className="impact-stat-grid mt-12">
          {impactSnapshot.map((item, index) => (
            <FadeIn key={item.label} staggerIndex={index}>
              <StatCell item={item} index={index} start={start} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
