"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Heart } from "lucide-react";
import { HeroThemeTransition } from "@/components/home/HeroThemeTransition";
import { useTheme } from "@/components/theme/ThemeProvider";
import { ButtonLink } from "@/components/ui/ButtonLink";

const textTransition = { duration: 1.05, ease: [0.22, 1, 0.36, 1] as const };

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const { isDark } = useTheme();

  return (
    <HeroThemeTransition>
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 26 }}
        animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-xl pb-8"
      >
        <motion.h1
          aria-label="Where Creativity Becomes Care"
          animate={{ color: isDark ? "#f7f1e5" : "#ffffff" }}
          transition={textTransition}
          className="font-display max-w-[680px] text-6xl font-semibold leading-[0.9] md:text-7xl lg:text-8xl"
        >
          Where
          <br />
          Creativity
          <br />
          <span className="block whitespace-nowrap">
            Becomes{" "}
            <motion.span
              animate={{ color: isDark ? "#d4a853" : "#d8ad58" }}
              transition={textTransition}
              className="hero-care-script inline-block text-[0.92em] font-semibold italic"
            >
              Care
            </motion.span>
          </span>
        </motion.h1>
        <motion.p
          animate={{ color: isDark ? "#d8cdba" : "#f0d7a4" }}
          transition={textTransition}
          className="mt-5 text-base font-bold md:text-lg"
        >
          A Living Ecosystem of Care
        </motion.p>
        <motion.p
          animate={{ color: isDark ? "rgba(247,241,229,0.86)" : "rgba(255,255,255,0.86)" }}
          transition={textTransition}
          className="mt-3 max-w-md text-base font-semibold leading-8 md:text-lg"
        >
          Nurturing children and communities through education, art, nature, healing, and human
          connection.
        </motion.p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="#programs" variant="primary" icon={<ArrowRight size={18} aria-hidden="true" />}>
            Discover Our Work
          </ButtonLink>
          <ButtonLink href="#support" variant="secondary" icon={<Heart size={18} aria-hidden="true" />}>
            Support the Work
          </ButtonLink>
        </div>
      </motion.div>
    </HeroThemeTransition>
  );
}
