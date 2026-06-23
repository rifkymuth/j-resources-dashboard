import type { AgeBuckets } from "@/types/chart-data";
import type { OpenCaseRow } from "@/types/case";

/** /aging-risiko — age distribution of open cases. */
export const AGE_BUCKETS: AgeBuckets = [
  { label: "0–30 hari", value: 0 },
  { label: "31–60 hari", value: 0 },
  { label: "61–90 hari", value: 0 },
  { label: ">90 hari", value: 32 },
];

/** Per-bucket color tokens for the vertical bar (>90 hari = red). */
export const AGE_BUCKET_COLORS = ["primary", "amber", "amber", "red"] as const;

/** /aging-risiko — "Daftar Kasus Terbuka Terlama" table. */
export const OPEN_CASES_LONGEST: OpenCaseRow[] = [
  {
    id: "GRV-BMN-250101…03a",
    desa: "Werdhi Agung",
    complaintType: "KETENAGAKERJAAN",
    status: "DALAM_PROSES",
    ageInDays: 520,
    risk: "TINGGI",
  },
  {
    id: "GRV-BMN-250109…4ce",
    desa: "Mopugad",
    complaintType: "PENCEMARAN",
    status: "MEDIASI",
    ageInDays: 498,
    risk: "SEDANG",
  },
  {
    id: "GRV-BMN-250121…000",
    desa: "Inobonto",
    complaintType: "PEMBEBASAN_LAHAN",
    status: "DIESKALASI",
    ageInDays: 470,
    risk: "TINGGI",
  },
  {
    id: "GRV-BMN-250203…b71",
    desa: "Lolak",
    complaintType: "LIMBAH",
    status: "LITIGASI",
    ageInDays: 451,
    risk: "TINGGI",
  },
  {
    id: "GRV-BMN-250218…9af",
    desa: "Baturapa",
    complaintType: "KONFLIK_HWN",
    status: "DALAM_PROSES",
    ageInDays: 433,
    risk: "SEDANG",
  },
];
