import type { StatusBreakdown } from "@/types/chart-data";

/** /kpi-eksekutif — case status group donut. */
export const STATUS_BREAKDOWN: StatusBreakdown = [
  { label: "Ditutup", value: 128 },
  { label: "Terbuka", value: 32 },
  { label: "Ditolak/Batal", value: 16 },
  { label: "Selesai", value: 9 },
];

/** Color tokens (CSS var names) aligned to the donut order above. */
export const STATUS_BREAKDOWN_COLORS = ["teal", "blue", "red", "primary"] as const;
