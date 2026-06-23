import type { Funnel } from "@/types/chart-data";

/**
 * /funnel-proses — 10-stage workflow funnel.
 *
 * The mockup notes: each case has a single current status, so this shows
 * "where cases stopped", not cumulative throughput. Bar colors signal the
 * stage kind (in-progress=blue, success=green/teal, rejected=red, cancelled=gray).
 */
export const FUNNEL_STAGES: Funnel = [
  { label: "Diterima", value: 1, color: "blue" },
  { label: "Dalam Proses", value: 15, color: "blue" },
  { label: "Mediasi", value: 6, color: "blue" },
  { label: "Dieskalasi", value: 5, color: "blue" },
  { label: "Litigasi", value: 3, color: "blue" },
  { label: "Ditolak Pengadu", value: 2, color: "blue" },
  { label: "Selesai", value: 9, color: "primary" },
  { label: "Ditutup", value: 128, color: "teal" },
  { label: "Ditolak", value: 13, color: "red" },
  { label: "Dibatalkan", value: 3, color: "gray-fade" },
];
