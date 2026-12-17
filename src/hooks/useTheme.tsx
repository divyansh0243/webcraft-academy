import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Theme = "light" | "dark" | "midnight" | "sepia" | "emerald";

export const THEME_OPTIONS: {
  id: Theme;
  label: string;
  swatch: string;
  bg: string;
  isDark: boolean;
}[] = [
  { id: "light", label: "Studio Light", swatch: "#2451E6", bg: "#FAF9F6", isDark: false },
  { id: "dark", label: "Deep Graphite", swatch: "#5B82FF", bg: "#0E0F12", isDark: true },
  { id: "midnight", label: "Midnight Nord", swatch: "#38BDF8", bg: "#09111E", isDark: true },
  { id: "sepia", label: "Warm Sepia", swatch: "#C2410C", bg: "#F6EFE2", isDark: false },
  { id: "emerald", label: "Emerald Matrix", swatch: "#10B981", bg: "#06130F", isDark: true },
];

export function isDarkTheme(t: Theme): boolean {
  return t === "dark" || t === "midnight" || t === "emerald";
}

interface ThemeContextValue {
  theme: Theme;
  isDark: boolean;
  fontScale: number;
  reducedMotion: boolean;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  cycleTheme: () => void;
  setFontScale: (scale: number) => void;
  setReducedMotion: (val: boolean) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const VALID_THEMES = new Set<Theme>(["light", "dark", "midnight", "sepia", "emerald"]);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(() => {
    try {
      const saved = localStorage.getItem("wc_theme") as Theme | null;
      if (saved && VALID_THEMES.has(saved)) return saved;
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
  const toggleTheme = () => setThemeState((prev) => (isDarkTheme(prev) ? "light" : "dark"));
  const cycleTheme = () =>
    setThemeState((prev) => {
      const idx = THEME_OPTIONS.findIndex((o) => o.id === prev);
      return THEME_OPTIONS[(idx + 1) % THEME_OPTIONS.length].id;
    });
  const setFontScale = (scale: number) => setFontScaleState(Math.max(0.85, Math.min(1.35, scale)));
  const setReducedMotion = (val: boolean) => setReducedMotionState(val);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        isDark: isDarkTheme(theme),
        fontScale,
        reducedMotion,
        setTheme,
        toggleTheme,
        cycleTheme,
        setFontScale,
        setReducedMotion,
      }}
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
