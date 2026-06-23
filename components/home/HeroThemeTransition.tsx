"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useTheme, type ThemeMode } from "@/components/theme/ThemeProvider";

type HeroThemeTransitionProps = {
  children: ReactNode;
  className?: string;
};

type GlowState = {
  id: number;
  direction: ThemeMode;
};

type MoonOrigin = {
  x: string;
  y: string;
};

const easeOut = [0.22, 1, 0.36, 1] as const;
const moonOrigins: Record<"desktop" | "mobile", MoonOrigin> = {
  desktop: { x: "72%", y: "24%" },
  mobile: { x: "65%", y: "20%" }
};

function useMoonOrigin() {
  const [origin, setOrigin] = useState(moonOrigins.desktop);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const updateOrigin = () => setOrigin(mediaQuery.matches ? moonOrigins.mobile : moonOrigins.desktop);

    updateOrigin();
    mediaQuery.addEventListener("change", updateOrigin);

    return () => mediaQuery.removeEventListener("change", updateOrigin);
  }, []);

  return origin;
}

export function HeroThemeTransition({ children, className = "" }: HeroThemeTransitionProps) {
  const { isDark, theme } = useTheme();
  const shouldReduceMotion = useReducedMotion();
  const moonOrigin = useMoonOrigin();
  const didMount = useRef(false);
  const glowId = useRef(0);
  const [activeGlow, setActiveGlow] = useState<GlowState | null>(null);

  useEffect(() => {
    if (shouldReduceMotion) {
      return;
    }

    if (!didMount.current) {
      didMount.current = true;
      return;
    }

    glowId.current += 1;
    const nextGlow = { id: glowId.current, direction: theme };
    setActiveGlow(nextGlow);

    const timeout = window.setTimeout(
      () => {
        setActiveGlow((currentGlow) => (currentGlow?.id === nextGlow.id ? null : currentGlow));
      },
      theme === "dark" ? 1800 : 1250
    );

    return () => window.clearTimeout(timeout);
  }, [shouldReduceMotion, theme]);

  return (
    <motion.section
      data-theme={theme}
      initial={false}
      animate={{ backgroundColor: isDark ? "#08140f" : "#17130f" }}
      transition={{ duration: 0.8, ease: easeOut }}
      className={`moonrise-hero relative isolate min-h-[620px] overflow-hidden text-white md:min-h-[660px] lg:min-h-[680px] ${className}`}
    >
      <motion.div
        className="absolute inset-0"
        initial={false}
        animate={{ opacity: isDark ? 0 : 1 }}
        transition={{
          duration: shouldReduceMotion ? 0.2 : 1.05,
          delay: isDark || shouldReduceMotion ? 0 : 0.1,
          ease: easeOut
        }}
      >
        <Image
          src="/images/ArtHero.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="hero-theme-image object-cover"
        />
      </motion.div>

      <motion.div
        className="absolute inset-0"
        initial={false}
        animate={{
          opacity: isDark ? 1 : 0,
          clipPath: shouldReduceMotion
            ? "inset(0 0 0 0)"
            : isDark
              ? `circle(145% at ${moonOrigin.x} ${moonOrigin.y})`
              : `circle(8% at ${moonOrigin.x} ${moonOrigin.y})`
        }}
        transition={{
          opacity: {
            duration: shouldReduceMotion ? 0.2 : isDark ? 1.2 : 0.95,
            delay: shouldReduceMotion ? 0 : isDark ? 0.18 : 0,
            ease: easeOut
          },
          clipPath: {
            duration: shouldReduceMotion ? 0 : isDark ? 1.55 : 1.18,
            delay: shouldReduceMotion ? 0 : isDark ? 0.28 : 0,
            ease: easeOut
          }
        }}
        style={{ willChange: "opacity, clip-path" }}
      >
        <Image
          src="/images/ArtHero_Night.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="hero-theme-image object-cover"
        />
      </motion.div>

      <motion.div
        className="absolute inset-0 bg-[#08140f]"
        initial={false}
        animate={{ opacity: isDark ? 0.22 : 0 }}
        transition={{ duration: shouldReduceMotion ? 0.2 : 0.9, ease: easeOut }}
        aria-hidden="true"
      />

      {activeGlow && !shouldReduceMotion ? (
        <motion.div
          key={activeGlow.id}
          className="pointer-events-none absolute z-[4] aspect-square w-[min(44vw,520px)] -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-screen"
          style={{
            left: moonOrigin.x,
            top: moonOrigin.y,
            background:
              "radial-gradient(circle, rgba(212,168,83,0.32) 0%, rgba(212,168,83,0.18) 28%, rgba(212,168,83,0.08) 48%, transparent 72%)",
            filter: "blur(8px)"
          }}
          initial={{
            opacity: activeGlow.direction === "dark" ? 0 : 0.24,
            scale: activeGlow.direction === "dark" ? 0.18 : 1.75
          }}
          animate={
            activeGlow.direction === "dark"
              ? { opacity: [0, 0.55, 0.26, 0], scale: [0.18, 0.92, 1.75, 2.45] }
              : { opacity: [0.24, 0.14, 0], scale: [1.75, 0.86, 0.22] }
          }
          transition={{
            duration: activeGlow.direction === "dark" ? 1.72 : 1.12,
            times: activeGlow.direction === "dark" ? [0, 0.18, 0.68, 1] : [0, 0.48, 1],
            ease: easeOut
          }}
          aria-hidden="true"
        />
      ) : null}

      <div className="absolute inset-0 z-[5] bg-[linear-gradient(90deg,rgba(12,10,8,0.88)_0%,rgba(20,15,11,0.72)_30%,rgba(18,13,9,0.24)_62%,rgba(12,10,8,0.44)_100%)]" />
      <motion.div
        className="absolute inset-0 z-[6] bg-[linear-gradient(90deg,rgba(8,20,15,0.95)_0%,rgba(8,20,15,0.78)_35%,rgba(8,20,15,0.2)_70%,rgba(8,20,15,0.46)_100%)]"
        initial={false}
        animate={{ opacity: isDark ? 1 : 0 }}
        transition={{ duration: shouldReduceMotion ? 0.2 : 1.1, ease: easeOut }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 z-[7] bg-[linear-gradient(180deg,rgba(0,0,0,0.18)_0%,rgba(0,0,0,0.03)_44%,rgba(8,20,15,0.55)_100%)]" />
      <div className="botanical-corner left-4 top-40 z-[8] h-28 w-40 md:left-10" aria-hidden="true" />

      <div className="section-shell relative z-10 flex min-h-[620px] items-center pt-24 md:min-h-[660px] lg:min-h-[680px]">
        {children}
      </div>
    </motion.section>
  );
}
