import type { MonthLabel, MonthlySeries } from "@/types/chart-data";

/** Canonical Indonesian short-form month labels (matches the mockup). */
export const MONTHS: MonthLabel[] = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
];

/** /kpi-eksekutif & /tren-waktu — keluhan masuk per bulan (bar/line). */
export const MONTHLY_INTAKE: MonthlySeries = {
  months: MONTHS,
  values: [11, 12, 6, 13, 13, 23, 24, 25, 18, 15, 15, 10],
};

/** /tren-waktu — % penyelesaian per bulan (line overlay on intake bar). */
export const MONTHLY_RESOLUTION_RATE: MonthlySeries = {
  months: MONTHS,
  values: [63.6, 66.7, 83.3, 92.3, 84.6, 91.3, 66.7, 68, 88.9, 60, 66.7, 50],
};

/** /tren-waktu — aktivitas penanganan (update/bulan, via Tgl_Update). */
export const MONTHLY_ACTIVITIES: MonthlySeries = {
  months: MONTHS,
  values: [28, 31, 22, 40, 42, 74, 73, 81, 70, 38, 50, 36],
};
