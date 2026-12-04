// The site's theme: @squonkstack/ui with the Vine Context brand, in the reader's
// colour mode. The mode follows the system until the reader picks one with the
// toggle; the choice is kept in localStorage. index.html sets the same mode on
// <html> before first paint, so the page never flashes the other theme.

import { SquonkThemeProvider } from "@squonkstack/ui/theme-provider";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Mode = "light" | "dark";

const KEY = "vine-theme";
/** Page colours, also written in index.html for the moment before the app loads. */
export const PAGE = { light: "#f5f9f5", dark: "#0a120e" } as const;

const saved = (): Mode | null => {
  try {
    const v = localStorage.getItem(KEY);
    return v === "light" || v === "dark" ? v : null;
  } catch {
    return null;
  }
};

const systemMode = (): Mode => (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

const ModeContext = createContext<{ mode: Mode; toggle: () => void }>({ mode: "light", toggle: () => {} });

/** The colour mode in use, and the toggle that switches and remembers it. */
export const useMode = () => useContext(ModeContext);

/** Vine green, the leaf of the mark, with greens for the page and amber for questions. */
const COLOURS = {
  light: {
    primary: "#1f7a46",
    primaryGradientStart: "#2f9a5c",
    backgroundDefault: PAGE.light,
    backgroundSurface: "#ffffff",
    backgroundSubtle: "#e9f2eb",
    textPrimary: "#10231a",
    textSecondary: "#3b5146",
    textMuted: "#586d62",
    borderDefault: "#d2e1d6",
    borderStrong: "#a3bdad",
    dataSeries1: "#1f7a46",
    dataSeries2: "#b7791f",
    dataSeries3: "#4f6f8f",
  },
  dark: {
    primary: "#7fd39d",
    primaryGradientStart: "#5fbf86",
    backgroundDefault: PAGE.dark,
    backgroundSurface: "#101b15",
    backgroundSubtle: "#17261d",
    textPrimary: "#e9f4ed",
    textSecondary: "#b5c9bc",
    textMuted: "#8fa698",
    borderDefault: "#22362a",
    borderStrong: "#3a5544",
    dataSeries1: "#7fd39d",
    dataSeries2: "#f2b950",
    dataSeries3: "#9db8d6",
  },
};

export function VineTheme({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<Mode>(() => saved() ?? systemMode());

  // Follow the system while the reader has made no choice of their own.
  useEffect(() => {
    const q = matchMedia("(prefers-color-scheme: dark)");
    const on = () => {
      if (!saved()) setMode(q.matches ? "dark" : "light");
    };
    q.addEventListener("change", on);
    return () => q.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = mode;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", PAGE[mode]);
  }, [mode]);

  const toggle = useCallback(() => {
    setMode((m) => {
      const next = m === "dark" ? "light" : "dark";
      try {
        localStorage.setItem(KEY, next);
      } catch {
        // Private mode: the choice lasts for this visit only.
      }
      return next;
    });
  }, []);

  const value = useMemo(() => ({ mode, toggle }), [mode, toggle]);

  return (
    <ModeContext.Provider value={value}>
      <SquonkThemeProvider
        mode={mode}
        withGlobalStyles
        primitives={{
          colors: COLOURS.light,
          darkColors: COLOURS.dark,
          deriveFromPrimary: true,
          primaryGradient: true,
          primaryGradientAngle: 135,
          neutralTint: 0.15,
          softToneStrength: 0.14,
          // Corners: 16px on a card, 8px on a button or a field, 4px on a tag. No pill-shaped controls.
          borderRadiusPx: 8,
          controlRadiusPx: 8,
          pillControls: false,
          indicatorStyle: "underline",
        }}
        roleBindings={{
          // A soft wash of the brand behind the whole page, close to the page colour.
          "components.page.backgroundImage": {
            light:
              "radial-gradient(ellipse 70% 55% at 82% -5%, rgba(47,154,92,0.16), transparent 70%), radial-gradient(ellipse 50% 40% at 0% 30%, rgba(226,162,51,0.07), transparent 70%)",
            dark:
              "radial-gradient(ellipse 70% 55% at 82% -5%, rgba(127,211,157,0.13), transparent 70%), radial-gradient(ellipse 50% 40% at 0% 30%, rgba(242,185,80,0.05), transparent 70%)",
          },
        }}
      >
        {children}
      </SquonkThemeProvider>
    </ModeContext.Provider>
  );
}
