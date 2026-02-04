import { tokens } from "./tokens";

export const theme = {
  ...tokens,
  layout: {
    maxWidth: "1200px",
    gridGap: tokens.spacing.lg,
  },
} as const;
