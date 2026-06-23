"use client";

import type { CSSProperties, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";

type FadeInProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  staggerIndex?: number;
  style?: CSSProperties;
  y?: number;
};

export function FadeIn({
  children,
  className = "",
  delay = 0,
  staggerIndex,
  style,
  y = 24
}: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setVisible(true);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.14 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const revealStyle = {
    "--reveal-y": `${y}px`,
    "--reveal-delay": `${delay}ms`,
    ...(typeof staggerIndex === "number" ? { "--stagger-index": staggerIndex } : {}),
    ...style
  } as CSSProperties;

  return (
    <div
      ref={ref}
      style={revealStyle}
      onTransitionEnd={() => setComplete(true)}
      className={`reveal ${visible ? "is-visible" : ""} ${complete ? "reveal-complete" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
