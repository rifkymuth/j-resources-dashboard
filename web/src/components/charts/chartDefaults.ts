"use client";

import { Chart } from "chart.js/auto";

/**
 * Color tokens used by chart wrappers. Mirrors the JS `C` map from the mockup
 * (and the Tailwind theme tokens in `web/src/app/globals.css`).
 *
 * We keep these as concrete hex values because Chart.js cannot read CSS vars
 * at the time the dataset config is built.
 */
export const CHART_COLORS = {
  primary: "#1f6f54",
  "primary-2": "#2e8b6b",
  gold: "#c9a227",
  blue: "#2f6fb0",
  teal: "#179c8e",
  amber: "#e08a1e",
  red: "#c0473f",
  "gray-fade": "#9aa6b2",
  ink: "#1c2733",
  muted: "#6b7886",
} as const;

export type ChartColorToken = keyof typeof CHART_COLORS;

/** Resolve a token (or pass through a literal hex/rgba string). */
export function color(token: string): string {
  return (CHART_COLORS as Record<string, string>)[token] ?? token;
}

let registered = false;
/** Apply font/color defaults exactly once, on first chart mount. */
export function ensureChartDefaults() {
  if (registered) return;
  registered = true;
  Chart.defaults.font.family = "Segoe UI, Roboto, sans-serif";
  Chart.defaults.font.size = 11;
  Chart.defaults.color = CHART_COLORS.muted;
}
