/**
 * Shared design tokens for the agrag-labs brand.
 * @module @agrag-labs/brand-tokens
 */

export const defaultTokens = {
  colors: {
    primary: "#0070f3",
    secondary: "#6b7280",
  },
  fonts: {
    sans: "Inter, system-ui, sans-serif",
    mono: "JetBrains Mono, monospace",
  },
} as const;

export type BrandTokens = typeof defaultTokens;
