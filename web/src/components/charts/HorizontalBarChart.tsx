"use client";

import { Bar } from "react-chartjs-2";

import { color, ensureChartDefaults, type ChartColorToken } from "./chartDefaults";
import type { CategoryValue } from "@/types/chart-data";

interface HorizontalBarChartProps {
  data: CategoryValue[];
  /** Single color token OR an array (one per bar — used by the funnel). */
  barColor: ChartColorToken | string | readonly (ChartColorToken | string)[];
}

export function HorizontalBarChart({ data, barColor }: HorizontalBarChartProps) {
  ensureChartDefaults();

  const backgroundColor = Array.isArray(barColor)
    ? barColor.map((c) => color(c))
    : color(barColor as string);

  return (
    <Bar
      data={{
        labels: data.map((d) => d.label),
        datasets: [
          {
            data: data.map((d) => d.value),
            backgroundColor,
            borderRadius: 3,
          },
        ],
      }}
      options={{
        responsive: true,
        maintainAspectRatio: false,
        indexAxis: "y",
        plugins: { legend: { display: false } },
        scales: { x: { grid: { color: "#eef2f6" } } },
      }}
    />
  );
}
