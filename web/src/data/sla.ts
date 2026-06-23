import type { SlaBreakdown } from "@/types/chart-data";

/** /funnel-proses — SLA respon pertama donut. */
export const SLA_BREAKDOWN: SlaBreakdown = [
  { label: "Tepat Waktu", value: 115 },
  { label: "Terlambat", value: 35 },
  { label: "Belum Ditanggapi & Lewat Batas", value: 35 },
];

export const SLA_BREAKDOWN_COLORS = ["primary", "amber", "red"] as const;
