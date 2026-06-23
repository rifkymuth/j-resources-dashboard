/**
 * Core GRM domain enums and identifiers (Indonesian terms preserved).
 *
 * Sourced from the DAX-style comments and inline labels in
 * docs/GRM_Dashboard_Mockup.html.
 */

/** Workflow stages in their canonical order (matches Dim_Status.Urutan). */
export type CaseStatus =
  | "DITERIMA"
  | "DALAM_PROSES"
  | "MEDIASI"
  | "DIESKALASI"
  | "LITIGASI"
  | "DITOLAK_PENGADU"
  | "SELESAI"
  | "DITUTUP"
  | "DITOLAK"
  | "DIBATALKAN";

/** High-level grouping used in the executive donut. */
export type CaseStatusGroup = "DITUTUP" | "TERBUKA" | "DITOLAK_BATAL" | "SELESAI";

export type RiskLevel = "TINGGI" | "SEDANG" | "RENDAH" | "KOSONG";

export type ComplaintType =
  | "KETENAGAKERJAAN"
  | "PENCEMARAN"
  | "PEMBEBASAN_LAHAN"
  | "KONFLIK_HWN"
  | "KLAIM_LOKAL_ADAT"
  | "LIMBAH"
  | "INFRASTRUKTUR"
  | "LAINNYA";

export type SlaBucket = "TEPAT_WAKTU" | "TERLAMBAT" | "BELUM_DAN_LEWAT";

/** Bolaang Mongondow regency, primary kecamatan. */
export type Kecamatan = "Lolak" | "Dumoga" | "Lolayan" | "Bolaang";

/** Site / operational location (currently a single placeholder). */
export type Site = string;

export type Desa = string;
