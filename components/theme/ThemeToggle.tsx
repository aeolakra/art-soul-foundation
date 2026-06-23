"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/theme/ThemeProvider";

type ThemeToggleProps = {
  className?: string;
  compact?: boolean;
};

export function ThemeToggle({ className = "", compact = false }: ThemeToggleProps) {
  const { isDark, toggleTheme } = useTheme();
  const shouldReduceMotion = useReducedMotion();
  const Icon = isDark ? Moon : Sun;

  return (
    <button
      type="button"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
      onClick={toggleTheme}
      className={`group inline-flex h-11 items-center gap-2 rounded-full border px-2 transition duration-300 focus-visible:outline focus-visible:outline-2 ${
        isDark
          ? "border-[#d4a853]/35 bg-[#08140f]/65 text-[#f7f1e5] shadow-[0_14px_34px_rgba(0,0,0,0.18)]"
          : "border-white/24 bg-white/12 text-white backdrop-blur hover:bg-white/18"
      } ${className}`}
    >
      <span
        className={`relative h-7 w-[58px] rounded-full border transition duration-300 ${
          isDark
            ? "border-[#d4a853]/28 bg-[#10291d]"
            : "border-white/25 bg-[rgba(255,250,242,0.16)]"
        }`}
        aria-hidden="true"
      >
        <motion.span
          className={`absolute left-1 top-1 grid h-5 w-5 place-items-center rounded-full shadow-sm ${
            isDark ? "text-[#10291d]" : "text-[#8d6220]"
          }`}
          animate={{
            x: isDark ? 29 : 0,
            backgroundColor: isDark ? "#d4a853" : "#f7ead5"
          }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { type: "spring", stiffness: 220, damping: 24, mass: 0.8 }
          }
        >
          <Icon size={13} strokeWidth={2} />
        </motion.span>
      </span>
      {compact ? null : (
        <span className="hidden pr-2 text-xs font-extrabold uppercase tracking-[0.16em] xl:inline">
          {isDark ? "Moonlit" : "Daylight"}
        </span>
      )}
    </button>
  );
}
