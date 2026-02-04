import type { ThemeTokens } from "../types";

export const tokens: ThemeTokens = {
  colors: {
    obsidian: "#0b0b0e",
    carbon: "#141418",
    graphite: "#1d1f24",
    platinum: "#e5e1d8",
    champagne: "#f2ede4",
    gold: "#c7a86a",
  },
  typography: {
    fonts: {
      display: "'Libre Baskerville', 'Times New Roman', serif",
      body: "'Inter', 'Helvetica Neue', Arial, sans-serif",
    },
    sizes: {
      xs: "0.75rem",
      sm: "0.875rem",
      md: "1rem",
      lg: "1.25rem",
      xl: "1.75rem",
      xxl: "2.5rem",
    },
    tracking: {
      tight: "-0.02em",
      normal: "0em",
      wide: "0.08em",
    },
  },
  spacing: {
    xs: "4px",
    sm: "8px",
    md: "16px",
    lg: "24px",
    xl: "40px",
    xxl: "64px",
  },
  radii: {
    sm: "4px",
    md: "8px",
    lg: "16px",
    full: "999px",
  },
  shadows: {
    subtle: "0 10px 30px rgba(0, 0, 0, 0.25)",
    deep: "0 20px 60px rgba(0, 0, 0, 0.45)",
  },
};
