"use client";

import Lottie from "lottie-react";
import { Heart } from "lucide-react";
import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import loadingHeart from "@/public/lottie/loading-heart.json";

const LOADER_KEY = "art-soul-loader-seen";

export function SiteLoader() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    let hasSeenLoader = false;
    const forceLoader = new URLSearchParams(window.location.search).has("loader");

    try {
      hasSeenLoader = window.sessionStorage.getItem(LOADER_KEY) === "true";
    } catch {
      hasSeenLoader = false;
    }

    if (hasSeenLoader && !forceLoader) {
      setVisible(false);
      return;
    }

    try {
      window.sessionStorage.setItem(LOADER_KEY, "true");
    } catch {
      // Storage can be unavailable in some private or embedded browser contexts.
    }

    document.body.style.overflow = "hidden";

    const leaveTimer = window.setTimeout(() => {
      setLeaving(true);
    }, shouldReduceMotion ? 450 : 1500);

    const hideTimer = window.setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = "";
    }, shouldReduceMotion ? 650 : 2050);

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(hideTimer);
      document.body.style.overflow = "";
    };
  }, [shouldReduceMotion]);

  if (!visible) {
    return null;
  }

  return (
    <div
      role="status"
      aria-label="Loading Art and Soul Foundation"
      className={`site-loader site-loader-autohide fixed inset-0 z-[999] grid place-items-center transition duration-700 ${
        leaving ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex -translate-y-10 flex-col items-center justify-center px-6 text-center md:-translate-y-12">
        <div className="relative grid h-[19.5rem] w-[19.5rem] max-w-[86vw] place-items-center md:h-[23.4rem] md:w-[23.4rem]">
          <Lottie
            animationData={loadingHeart}
            loop={!shouldReduceMotion}
            autoplay={!shouldReduceMotion}
            className="h-full w-full"
            aria-hidden="true"
          />
          {shouldReduceMotion ? (
            <Heart
              aria-hidden="true"
              className="absolute text-[var(--gold)]"
              size={42}
              strokeWidth={1.5}
            />
          ) : null}
        </div>
        <p className="font-display -mt-12 text-3xl font-semibold text-[var(--forest)] md:-mt-16 md:text-4xl">
          Art & Soul Foundation
        </p>
        <p className="mt-2 text-xs font-extrabold uppercase tracking-[0.22em] text-[var(--gold)]">
          A Living Ecosystem of Care
        </p>
      </div>
    </div>
  );
}
