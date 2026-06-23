import type { ComplaintType, Kecamatan, Site } from "./domain";

/**
 * Cross-page filter state. Currently display-only — the filter chips render
 * these but no UI updates them yet. Fetchers already accept a `FilterState?`
 * argument so wiring URL search params later is a localized change.
 */
export interface FilterState {
  /** Period label, e.g. "2025 (Jan–Des)" — represented as a free string until a date range picker exists. */
  period: string;
  kecamatan: Kecamatan | "Semua";
  complaintType: ComplaintType | "Semua";
  site: Site | "Semua";
}

export const DEFAULT_FILTERS: FilterState = {
  period: "2025 (Jan–Des)",
  kecamatan: "Semua",
  complaintType: "Semua",
  site: "Semua",
};
