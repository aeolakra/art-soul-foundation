"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useTheme, type ThemeMode } from "@/components/theme/ThemeProvider";

type WaveState = {
  id: number;
  direction: ThemeMode;
};

type MoonOrigin = {
  x: string;
  y: string;
};

const easeOut = [0.22, 1, 0.36, 1] as const;
const origins: Record<"desktop" | "mobile", MoonOrigin> = {
  desktop: { x: "72%", y: "24%" },
  mobile: { x: "65%", y: "20%" }
};

function useViewportMoonOrigin() {
  const [origin, setOrigin] = useState<MoonOrigin>(origins.desktop);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const updateOrigin = () => setOrigin(mediaQuery.matches ? origins.mobile : origins.desktop);

    updateOrigin();
    mediaQuery.addEventListener("change", updateOrigin);

    return () => mediaQuery.removeEventListener("change", updateOrigin);
  }, []);

  return origin;
}

export function ThemeTransitionOverlay() {
  const { isDark, theme } = useTheme();
  const shouldReduceMotion = useReducedMotion();
  const origin = useViewportMoonOrigin();
  const didMount = useRef(false);
  const waveId = useRef(0);
  const [activeWave, setActiveWave] = useState<WaveState | null>(null);

  useEffect(() => {
    if (shouldReduceMotion) {
      return;
    }

    if (!didMount.current) {
      didMount.current = true;
      return;
    }

    waveId.current += 1;
    const nextWave = { id: waveId.current, direction: theme };
    setActiveWave(nextWave);

    const timeout = window.setTimeout(
      () => {
        setActiveWave((currentWave) => (currentWave?.id === nextWave.id ? null : currentWave));
      },
      theme === "dark" ? 1700 : 1180
    );

    return () => window.clearTimeout(timeout);
  }, [shouldReduceMotion, theme]);

  return (
    <>
      <motion.div
        className="pointer-events-none fixed inset-0 z-[35]"
        initial={false}
        animate={{ opacity: isDark ? 0.1 : 0 }}
        transition={{ duration: shouldReduceMotion ? 0.2 : 1.15, ease: easeOut }}
        style={{
          background:
            "radial-gradient(circle at 72% 17%, rgba(212,168,83,0.18), transparent 26%), radial-gradient(circle at 18% 64%, rgba(247,241,229,0.07), transparent 24%)"
        }}
        aria-hidden="true"
      />

      <motion.div
        className="pointer-events-none fixed inset-0 z-[34]"
        initial={false}
        animate={{ opacity: isDark ? 0.55 : 0 }}
        transition={{ duration: shouldReduceMotion ? 0.2 : 1.05, ease: easeOut }}
        style={{
          background:
            "radial-gradient(circle at 24% 18%, rgba(247,241,229,0.055) 0 1px, transparent 1.5px), radial-gradient(circle at 68% 42%, rgba(247,241,229,0.045) 0 1px, transparent 1.5px), radial-gradient(circle at 86% 70%, rgba(212,168,83,0.055) 0 1px, transparent 1.5px)",
          backgroundSize: "220px 220px, 260px 260px, 310px 310px"
        }}
        aria-hidden="true"
      />

      {activeWave && !shouldReduceMotion ? (
        <motion.div
          key={activeWave.id}
          className="pointer-events-none fixed z-[70] aspect-square w-[34vmax] -translate-x-1/2 -translate-y-1/2 rounded-full"
          initial={{
            opacity: activeWave.direction === "dark" ? 0 : 0.22,
            scale: activeWave.direction === "dark" ? 0.15 : 8
          }}
          animate={{
            opacity:
              activeWave.direction === "dark" ? [0, 0.32, 0.16, 0] : [0.2, 0.12, 0],
            scale: activeWave.direction === "dark" ? [0.15, 1.15, 4.2, 8] : [8, 2.2, 0.18]
          }}
          transition={{
            duration: activeWave.direction === "dark" ? 1.6 : 1.08,
            times: activeWave.direction === "dark" ? [0, 0.2, 0.72, 1] : [0, 0.58, 1],
            ease: easeOut
          }}
          style={{
            left: origin.x,
            top: origin.y,
            background:
              "radial-gradient(circle, rgba(212,168,83,0.28) 0%, rgba(212,168,83,0.16) 26%, rgba(8,20,15,0.18) 58%, transparent 72%)",
            filter: "blur(2px)",
            willChange: "transform, opacity"
          }}
          aria-hidden="true"
        />
      ) : null}
    </>
  );
}
