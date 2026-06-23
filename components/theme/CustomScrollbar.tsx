"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

const minThumbHeight = 58;

export function CustomScrollbar() {
  const trackRef = useRef<HTMLButtonElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: shouldReduceMotion ? 1000 : 130,
    damping: shouldReduceMotion ? 100 : 28,
    mass: 0.22
  });
  const [trackHeight, setTrackHeight] = useState(0);
  const [thumbHeight, setThumbHeight] = useState(minThumbHeight);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrollable, setScrollable] = useState(false);

  const updateMeasurements = useCallback(() => {
    const documentHeight = document.documentElement.scrollHeight;
    const viewportHeight = window.innerHeight;
    const mobileTrack = window.matchMedia("(max-width: 767px)").matches;
    const fallbackTrackHeight = viewportHeight - (mobileTrack ? 120 : 146);
    const nextTrackHeight =
      trackRef.current?.getBoundingClientRect().height ?? Math.max(fallbackTrackHeight, 0);
    const maxScroll = documentHeight - viewportHeight;

    setScrollable(maxScroll > 24);
    setTrackHeight(nextTrackHeight);
    setThumbHeight(
      Math.max(minThumbHeight, Math.min(nextTrackHeight, (viewportHeight / documentHeight) * nextTrackHeight))
    );
  }, []);

  useEffect(() => {
    updateMeasurements();

    const resizeObserver = new ResizeObserver(updateMeasurements);
    resizeObserver.observe(document.documentElement);
    window.addEventListener("resize", updateMeasurements);
    window.addEventListener("load", updateMeasurements);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateMeasurements);
      window.removeEventListener("load", updateMeasurements);
    };
  }, [updateMeasurements]);

  const maxThumbTravel = Math.max(trackHeight - thumbHeight, 0);

  useEffect(() => {
    return scrollYProgress.on("change", setScrollProgress);
  }, [scrollYProgress]);

  const handleTrackClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect) return;

    const clickProgress = Math.min(Math.max((event.clientY - rect.top) / rect.height, 0), 1);
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

    window.scrollTo({
      top: maxScroll * clickProgress,
      behavior: shouldReduceMotion ? "auto" : "smooth"
    });
  };

  if (!scrollable) {
    return null;
  }

  return (
    <div className="custom-scrollbar-shell">
      <button
        ref={trackRef}
        type="button"
        aria-label="Page scroll progress"
        onClick={handleTrackClick}
        className="custom-scrollbar-track"
      >
        <motion.span
          className="custom-scrollbar-progress"
          style={{ scaleY: smoothProgress }}
          aria-hidden="true"
        />
        <motion.span
          className="custom-scrollbar-thumb"
          animate={{ y: scrollProgress * maxThumbTravel }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { type: "spring", stiffness: 180, damping: 28, mass: 0.22 }
          }
          style={{ height: thumbHeight }}
          aria-hidden="true"
        >
          <span className="custom-scrollbar-thumb-core" />
          <span className="custom-scrollbar-thumb-glow" />
        </motion.span>
      </button>
    </div>
  );
}
