"use client";

import { Line } from "react-chartjs-2";

import { color, ensureChartDefaults, type ChartColorToken } from "./chartDefaults";

interface LineChartProps {
  labels: string[];
  values: number[];
  label: string;
  lineColor: ChartColorToken | string;
  /** Fill the area under the line with a soft tint (e.g. for the gold trend1). */
  fill?: boolean;
  /** Override the fill tint; defaults to a low-opacity gold matching the mockup. */
  fillColor?: string;
}

export function LineChart({
  labels,
  values,
  label,
  lineColor,
  fill = false,
  fillColor = "rgba(201, 162, 39, 0.15)",
}: LineChartProps) {
  ensureChartDefaults();

  return (
    <Line
      data={{
        labels,
        datasets: [
          {
            label,
            data: values,
            borderColor: color(lineColor as string),
            backgroundColor: fill ? fillColor : color(lineColor as string),
            fill,
            tension: 0.35,
            pointRadius: 3,
            borderWidth: 2,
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
