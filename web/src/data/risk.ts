import type { RiskBuckets } from "@/types/chart-data";

/** /aging-risiko — total vs terbuka per risk level (grouped vertical bars). */
export const RISK_BUCKETS: RiskBuckets = [
  { label: "Sedang", total: 57, terbuka: 12 },
  { label: "Tinggi", total: 54, terbuka: 8 },
  { label: "Rendah", total: 43, terbuka: 12 },
  { label: "(kosong)", total: 31, terbuka: 0 },
];
