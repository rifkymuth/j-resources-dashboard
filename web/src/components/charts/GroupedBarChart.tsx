"use client";

import { Bar } from "react-chartjs-2";

import { color, ensureChartDefaults, type ChartColorToken } from "./chartDefaults";

interface GroupedBarSeries {
  label: string;
  color: ChartColorToken | string;
  values: number[];
}

interface GroupedBarChartProps {
  labels: string[];
  series: GroupedBarSeries[];
}

/**
 * Grouped vertical bar with a legend on top. Used by /aging-risiko for
 * "Kasus per Tingkat Risiko (total vs terbuka)".
 */
export function GroupedBarChart({ labels, series }: GroupedBarChartProps) {
  ensureChartDefaults();

  return (
    <Bar
      data={{
        labels,
        datasets: series.map((s) => ({
          label: s.label,
          data: s.values,
          backgroundColor: color(s.color),
          borderRadius: 3,
        })),
      }}
      options={{
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: "top" } },
        scales: { y: { grid: { color: "#eef2f6" } } },
      }}
    />
  );
}
