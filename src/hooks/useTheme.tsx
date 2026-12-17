import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type Theme = "light" | "dark";

interface ThemeContextValue {
  theme: Theme;
  fontScale: number;
  reducedMotion: boolean;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  setFontScale: (scale: number) => void;
  setReducedMotion: (val: boolean) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(() => {
    try {
      const saved = localStorage.getItem("wc_theme");
      if (saved === "dark" || saved === "light") return saved;
    } catch {
      // ignore storage failures
    }
    return typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });

  const [fontScale, setFontScaleState] = useState<number>(() => {
    try {
      const saved = Number(localStorage.getItem("wc_font_scale"));
      if (saved >= 0.85 && saved <= 1.35) return saved;
    } catch {
      // ignore
    }
    return 1;
  });

  const [reducedMotion, setReducedMotionState] = useState<boolean>(() => {
    try {
      if (localStorage.getItem("wc_reduced_motion") === "true") return true;
    } catch {
      // ignore
    }
    return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("wc_theme", theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.style.setProperty("--reader-font-scale", String(fontScale));
    try {
      localStorage.setItem("wc_font_scale", String(fontScale));
    } catch {
      // ignore
    }
  }, [fontScale]);

  useEffect(() => {
    document.documentElement.setAttribute("data-reduced-motion", reducedMotion ? "true" : "false");
    try {
      localStorage.setItem("wc_reduced_motion", String(reducedMotion));
    } catch {
      // ignore
    }
  }, [reducedMotion]);

  const setTheme = (t: Theme) => setThemeState(t);
  const toggleTheme = () => setThemeState((prev) => (prev === "light" ? "dark" : "light"));
  const setFontScale = (scale: number) => setFontScaleState(Math.max(0.85, Math.min(1.35, scale)));
  const setReducedMotion = (val: boolean) => setReducedMotionState(val);

  return (
    <ThemeContext.Provider
      value={{ theme, fontScale, reducedMotion, setTheme, toggleTheme, setFontScale, setReducedMotion }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside ThemeProvider");
  return ctx;
}
