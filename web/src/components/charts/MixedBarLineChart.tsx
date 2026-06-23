"use client";

import { Chart as ChartJSReact } from "react-chartjs-2";

import { color, ensureChartDefaults, type ChartColorToken } from "./chartDefaults";

interface MixedBarLineChartProps {
  labels: string[];
  bar: { label: string; values: number[]; color: ChartColorToken | string };
  /** Line plotted on a right-side axis 0..100 with a "%" suffix. */
  line: { label: string; values: number[]; color: ChartColorToken | string };
}

/**
 * Dual-axis: bar on left axis (counts), line on right axis (percent 0–100).
 * Used by /tren-waktu for "Keluhan Masuk vs % Penyelesaian".
 */
export function MixedBarLineChart({ labels, bar, line }: MixedBarLineChartProps) {
  ensureChartDefaults();

  return (
    <ChartJSReact
      type="bar"
      data={{
        labels,
        datasets: [
          {
            type: "bar" as const,
            label: bar.label,
            data: bar.values,
            backgroundColor: color(bar.color as string),
            yAxisID: "y",
            order: 2,
          },
          {
            type: "line" as const,
            label: line.label,
            data: line.values,
            borderColor: color(line.color as string),
            backgroundColor: color(line.color as string),
            yAxisID: "y1",
            tension: 0.3,
            order: 1,
          },
        ],
      }}
      options={{
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: "top" } },
        scales: {
          y: { position: "left", grid: { color: "#eef2f6" } },
          y1: {
            position: "right",
            min: 0,
            max: 100,
            grid: { display: false },
            ticks: { callback: (v) => `${v}%` },
          },
        },
      }}
    />
  );
}
