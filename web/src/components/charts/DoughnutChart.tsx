"use client";

import { Doughnut } from "react-chartjs-2";

import { color, ensureChartDefaults, type ChartColorToken } from "./chartDefaults";
import type { CategoryValue } from "@/types/chart-data";

interface DoughnutChartProps {
  data: CategoryValue[];
  /** Token names from CHART_COLORS, one per slice. */
  colors: readonly (ChartColorToken | string)[];
  /** Where to place the legend (default: 'right'). */
  legend?: "right" | "bottom" | "top" | "left" | "none";
  /** Inner cutout percentage as a string, e.g. '62%'. */
  cutout?: string;
}

export function DoughnutChart({
  data,
  colors,
  legend = "right",
  cutout = "62%",
}: DoughnutChartProps) {
  ensureChartDefaults();

  return (
    <Doughnut
      data={{
        labels: data.map((d) => d.label),
        datasets: [
          {
            data: data.map((d) => d.value),
            backgroundColor: colors.map((c) => color(c)),
            borderColor: "#ffffff",
            borderWidth: 2,
          },
        ],
      }}
      options={{
        responsive: true,
        maintainAspectRatio: false,
        cutout,
        plugins: {
          legend:
            legend === "none"
              ? { display: false }
              : { display: true, position: legend },
        },
      }}
    />
  );
}
