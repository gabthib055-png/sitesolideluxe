import type { AnimationPreset } from "../types";

export const animationPresets: Record<string, AnimationPreset> = {
  introReveal: {
    key: "introReveal",
    description: "Slow reveal used for hero sequences.",
    durationMs: 1200,
    easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
    delayMs: 200,
  },
  parallaxDrift: {
    key: "parallaxDrift",
    description: "Gentle drift for cinematic depth.",
    durationMs: 1600,
    easing: "cubic-bezier(0.16, 1, 0.3, 1)",
  },
  spotlightFade: {
    key: "spotlightFade",
    description: "Soft fade for detail highlights.",
    durationMs: 900,
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    staggerMs: 120,
  },
};
