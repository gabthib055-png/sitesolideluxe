export type NavItem = {
  id: string;
  label: string;
  href: string;
  kind?: "primary" | "secondary";
};

export type SectionAlignment = "left" | "center" | "right";

export type SectionDefinition = {
  id: string;
  title: string;
  summary: string;
  align?: SectionAlignment;
};

export type ThemeTokens = {
  colors: Record<string, string>;
  typography: {
    fonts: Record<string, string>;
    sizes: Record<string, string>;
    tracking: Record<string, string>;
  };
  spacing: Record<string, string>;
  radii: Record<string, string>;
  shadows: Record<string, string>;
};

export type AnimationPreset = {
  key: string;
  description: string;
  durationMs: number;
  easing: string;
  delayMs?: number;
  staggerMs?: number;
};
