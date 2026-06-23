"use client";

import { Bar } from "react-chartjs-2";

import { color, ensureChartDefaults, type ChartColorToken } from "./chartDefaults";
import type { CategoryValue } from "@/types/chart-data";

interface BarChartProps {
  data: CategoryValue[];
  barColor: ChartColorToken | string | readonly (ChartColorToken | string)[];
}

/** Vertical bar — used by the aging-by-bucket chart on /aging-risiko. */
export function BarChart({ data, barColor }: BarChartProps) {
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
        plugins: { legend: { display: false } },
        scales: { y: { grid: { color: "#eef2f6" } } },
      }}
    />
  );
}
