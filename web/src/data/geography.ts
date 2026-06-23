import type { DesaBreakdown, KecamatanBreakdown, KecamatanBubble } from "@/types/chart-data";

/**
 * /peta-spasial — placeholder "map": bubbles at fixed CSS percentages.
 * Will be replaced with a MapLibre + GeoJSON layer in a later milestone.
 */
export const KECAMATAN_BUBBLES: KecamatanBubble[] = [
  { label: "Lolak", count: 52, left: 24, top: 40, size: 74 },
  { label: "Dumoga", count: 46, left: 60, top: 30, size: 70 },
  { label: "Lolayan", count: 46, left: 46, top: 62, size: 70 },
  { label: "Bolaang", count: 41, left: 74, top: 58, size: 66 },
];

/** /peta-spasial — kasus per kecamatan (horizontal bar, right side of the row). */
export const KECAMATAN_TOTALS: KecamatanBreakdown = [
  { label: "Lolak", value: 52 },
  { label: "Dumoga", value: 46 },
  { label: "Lolayan", value: 46 },
  { label: "Bolaang", value: 41 },
];

/** /peta-spasial — top 10 desa (full-width horizontal bar). */
export const TOP_DESA: DesaBreakdown = [
  { label: "Werdhi Agung", value: 16 },
  { label: "Mongkoinit", value: 15 },
  { label: "Mopugad", value: 15 },
  { label: "Inobonto", value: 14 },
  { label: "Baturapa", value: 14 },
  { label: "Mogoyunggung", value: 14 },
  { label: "Lolak", value: 13 },
  { label: "Solog", value: 11 },
  { label: "Bombanon", value: 11 },
  { label: "Tungoi", value: 11 },
];
