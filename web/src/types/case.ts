import type { CaseStatus, ComplaintType, Desa, Kecamatan, RiskLevel, Site } from "./domain";

/**
 * Full case row (fact table shape). Today only OpenCaseRow is rendered;
 * Case is included so the future GraphQL fetcher already has a target type.
 */
export interface Case {
  id: string;
  registeredAt: string;        // ISO date — Tgl_Wktu_Pngduan
  closedAt?: string | null;    // ISO date when applicable
  status: CaseStatus;
  risk: RiskLevel;
  complaintType: ComplaintType;
  desa: Desa;
  kecamatan: Kecamatan;
  site?: Site;
  ageInDays: number;           // computed: days open as of report date
}

/** Row shape for the "Daftar Kasus Terbuka Terlama" table on /aging-risiko. */
export interface OpenCaseRow {
  id: string;
  desa: Desa;
  complaintType: ComplaintType;
  status: CaseStatus;
  ageInDays: number;
  risk: RiskLevel;
}
