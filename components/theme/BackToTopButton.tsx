"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUp, HeartHandshake } from "lucide-react";

export function BackToTopButton() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const glowOpacity = useTransform(scrollYProgress, [0, 0.12, 1], [0.32, 0.62, 0.82]);

  const scrollToHero = () => {
    window.scrollTo({
      top: 0,
      behavior: shouldReduceMotion ? "auto" : "smooth"
    });
  };

  return (
    <motion.button
      type="button"
      aria-label="Back to top hero section"
      onClick={scrollToHero}
      className="back-to-top-button group"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 16, scale: 0.94 }}
      animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
    >
      <motion.span className="back-to-top-glow" style={{ opacity: glowOpacity }} aria-hidden="true" />
      <span className="back-to-top-orbit" aria-hidden="true" />
      <span className="back-to-top-icon-wrap">
        <HeartHandshake size={18} strokeWidth={1.65} aria-hidden="true" />
        <ArrowUp size={14} strokeWidth={2.2} className="back-to-top-arrow" aria-hidden="true" />
      </span>
      <span className="back-to-top-label">Top</span>
    </motion.button>
  );
}
