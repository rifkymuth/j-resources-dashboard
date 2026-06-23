/**
 * KPI card shapes — one entry per card the mockup renders at the top of each page.
 *
 * Values are pre-formatted strings (e.g. "74,1%", "520") so that Indonesian
 * locale formatting is consistent. When data moves to the backend, formatting
 * stays a render-layer concern but raw numbers can be carried alongside.
 */

export type KpiTone = "default" | "good" | "warn" | "bad" | "blue";

export interface KpiValue {
  label: string;
  value: string;
  sub?: string;
  tone?: KpiTone;
}

/** /kpi-eksekutif — 6 cards. */
export interface KpiExecutive {
  totalKasus: KpiValue;
  persentasePenyelesaian: KpiValue;
  rataUmurKasusTerbuka: KpiValue;
  kasusTerbukaLewatBatas: KpiValue;
  kasusTinggi: KpiValue;
  kasusBaruBulanIni: KpiValue;
}

/** /funnel-proses — 4 cards. */
export interface KpiFunnel {
  pengaduanBaru: KpiValue;
  slaTepatWaktu: KpiValue;
  mediasi: KpiValue;
  eskalasiLitigasi: KpiValue;
}

/** /aging-risiko — 5 cards. */
export interface KpiAging {
  totalTerbuka: KpiValue;
  rataUmur: KpiValue;
  lewat90Hari: KpiValue;
  risikoTinggiTerbuka: KpiValue;
  risikoSedangTerbuka: KpiValue;
}
