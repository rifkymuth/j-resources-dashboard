/**
 * Domain-shaped data structures for each chart. Chart.js-specific shapes
 * stay inside the chart components; pages and fetchers speak this vocabulary.
 */

export interface CategoryValue {
  label: string;
  value: number;
}

/** Doughnut breakdown of case status groups. */
export type StatusBreakdown = CategoryValue[];

/** Horizontal bar: complaints by category (Top N). */
export type ComplaintTypeBreakdown = CategoryValue[];

/** Funnel: ordered stages, each with a bar value and its own color. */
export interface FunnelStage extends CategoryValue {
  color: "primary" | "primary-2" | "blue" | "teal" | "amber" | "red" | "gold" | "gray-fade";
}
export type Funnel = FunnelStage[];

/** SLA donut buckets. */
export type SlaBreakdown = CategoryValue[];

/** Risk dual-series bar: total vs open per risk level. */
export interface RiskBucket {
  label: string;     // Tinggi, Sedang, Rendah, (Kosong)
  total: number;
  terbuka: number;
}
export type RiskBuckets = RiskBucket[];

/** Aging buckets for open cases. */
export type AgeBuckets = CategoryValue[];

/** Months are 12 in canonical Indonesian short form. */
export type MonthLabel = "Jan" | "Feb" | "Mar" | "Apr" | "Mei" | "Jun" | "Jul" | "Agu" | "Sep" | "Okt" | "Nov" | "Des";

export interface MonthlySeries {
  months: MonthLabel[];
  values: number[];
}

/** Top-10 desa or per-kecamatan breakdowns (horizontal bar). */
export type DesaBreakdown = CategoryValue[];
export type KecamatanBreakdown = CategoryValue[];

/** Bubble on the placeholder map (positions are CSS %, not lat/lon). */
export interface KecamatanBubble {
  label: string;
  count: number;
  /** CSS left % — 0 to 100 */
  left: number;
  /** CSS top % — 0 to 100 */
  top: number;
  /** Pixel diameter for the bubble. */
  size: number;
}
