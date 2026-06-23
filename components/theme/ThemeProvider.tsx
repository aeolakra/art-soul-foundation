"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode
} from "react";

export type ThemeMode = "light" | "dark";

type ThemeContextValue = {
  theme: ThemeMode;
  isDark: boolean;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

type ThemeSurfaceStyle = {
  background?: string;
  borderColor?: string;
  boxShadow?: string;
  color?: string;
};

const darkSurfaceStyles: Array<[string, ThemeSurfaceStyle]> = [
  [".theme-section", { background: "#08140f" }],
  [
    ".theme-section-alt",
    {
      background:
        "radial-gradient(circle at 82% 12%, rgba(212, 168, 83, 0.105), transparent 30%), radial-gradient(circle at 8% 74%, rgba(247, 241, 229, 0.045), transparent 26%), #0b1a13"
    }
  ],
  [".theme-band", { background: "rgba(255, 255, 255, 0.045)" }],
  [
    ".paper-panel",
    {
      background:
        "linear-gradient(135deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.035)), rgba(255, 255, 255, 0.06)",
      borderColor: "rgba(212, 168, 83, 0.25)",
      boxShadow: "0 22px 70px rgba(0, 0, 0, 0.18)"
    }
  ],
  [
    ".theme-tile",
    {
      background: "rgba(255, 255, 255, 0.06)",
      borderColor: "rgba(212, 168, 83, 0.25)"
    }
  ],
  [
    ".theme-control-button",
    {
      background: "rgba(255, 255, 255, 0.07)",
      borderColor: "rgba(212, 168, 83, 0.26)",
      color: "#f7f1e5"
    }
  ],
  [
    ".program-card-badge",
    {
      background: "rgba(247, 241, 229, 0.1)",
      boxShadow: "0 12px 26px rgba(0, 0, 0, 0.22)"
    }
  ],
  [".button-link-primary", { background: "#163d2a", color: "#f7f1e5" }],
  [
    ".button-link-secondary",
    {
      background: "rgba(255, 255, 255, 0.09)",
      borderColor: "rgba(212, 168, 83, 0.28)",
      color: "#f7f1e5"
    }
  ],
  [".button-link-gold", { background: "#d4a853", color: "#08140f" }]
];

function applyThemeSurfaces(theme: ThemeMode) {
  if (theme === "dark") {
    document.body.style.background =
      "radial-gradient(circle at 74% 18%, rgba(212, 168, 83, 0.08), transparent 30%), linear-gradient(90deg, rgba(212, 168, 83, 0.025) 1px, transparent 1px), linear-gradient(180deg, rgba(255, 255, 255, 0.018) 1px, transparent 1px), #08140f";
    document.body.style.color = "#f7f1e5";

    darkSurfaceStyles.forEach(([selector, styles]) => {
      document.querySelectorAll<HTMLElement>(selector).forEach((element) => {
        if (styles.background) element.style.background = styles.background;
        if (styles.borderColor) element.style.borderColor = styles.borderColor;
        if (styles.boxShadow) element.style.boxShadow = styles.boxShadow;
        if (styles.color) element.style.color = styles.color;
      });
    });

    return;
  }

  document.body.style.background = "";
  document.body.style.color = "";

  darkSurfaceStyles.forEach(([selector, styles]) => {
    document.querySelectorAll<HTMLElement>(selector).forEach((element) => {
      if (styles.background) element.style.background = "";
      if (styles.borderColor) element.style.borderColor = "";
      if (styles.boxShadow) element.style.boxShadow = "";
      if (styles.color) element.style.color = "";
    });
  });
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>("light");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.body.dataset.theme = theme;
    document.documentElement.classList.toggle("dark", theme === "dark");
    applyThemeSurfaces(theme);
  }, [theme]);

  const setTheme = useCallback((nextTheme: ThemeMode) => {
    setThemeState(nextTheme);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((currentTheme) => (currentTheme === "dark" ? "light" : "dark"));
  }, []);

  const value = useMemo(
    () => ({
      theme,
      isDark: theme === "dark",
      setTheme,
      toggleTheme
    }),
    [setTheme, theme, toggleTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }

  return context;
}
