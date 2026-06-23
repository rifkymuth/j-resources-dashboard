import type { KpiAging, KpiExecutive, KpiFunnel } from "@/types/kpi";

/* All values transcribed verbatim from docs/GRM_Dashboard_Mockup.html. */

export const KPI_EXECUTIVE: KpiExecutive = {
  totalKasus: { label: "Total Kasus", value: "185", sub: "18 desa · 4 kecamatan" },
  persentasePenyelesaian: { label: "% Penyelesaian", value: "74,1%", sub: "137 kasus tuntas", tone: "good" },
  rataUmurKasusTerbuka: { label: "Kasus Terbuka", value: "32", sub: "17,3% dari total", tone: "blue" },
  kasusTerbukaLewatBatas: { label: "% Ketepatan Respon", value: "76,7%", sub: "115 dari 150 tepat waktu", tone: "warn" },
  kasusTinggi: { label: "Rata² Hari Selesai", value: "18,7", sub: "hari sejak pengaduan" },
  kasusBaruBulanIni: { label: "% Pengadu Puas", value: "84,0%", sub: "puas + sangat puas", tone: "good" },
};

export const KPI_FUNNEL: KpiFunnel = {
  pengaduanBaru: { label: "Total Kasus", value: "185" },
  slaTepatWaktu: { label: "Sudah Ditanggapi", value: "150", sub: "81,1%", tone: "blue" },
  mediasi: { label: "Kasus Tuntas", value: "137", sub: "74,1%", tone: "good" },
  eskalasiLitigasi: { label: "Total Aktivitas Update", value: "589", sub: "≈3,2 update/kasus" },
};

export const KPI_AGING: KpiAging = {
  totalTerbuka: { label: "Kasus Terbuka", value: "32", tone: "blue" },
  rataUmur: { label: "Rata² Umur Terbuka", value: "317", sub: "hari", tone: "warn" },
  lewat90Hari: { label: "Terbuka > 30 Hari", value: "32", tone: "bad" },
  risikoTinggiTerbuka: { label: "Terbuka > 60 Hari", value: "32", tone: "bad" },
  risikoSedangTerbuka: { label: "Risiko Tinggi", value: "54", sub: "8 masih terbuka", tone: "bad" },
};
