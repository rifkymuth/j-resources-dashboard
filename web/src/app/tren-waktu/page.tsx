import { ChartCard } from "@/components/primitives/ChartCard";
import { LineChart } from "@/components/charts/LineChart";
import { MixedBarLineChart } from "@/components/charts/MixedBarLineChart";
import { NoteAlert } from "@/components/primitives/NoteAlert";
import { PageTitle } from "@/components/primitives/PageTitle";
import {
  getMonthlyActivities,
  getMonthlyIntake,
  getMonthlyResolutionRate,
} from "@/lib/data";

export default async function Page() {
  const [intake, rate, activities] = await Promise.all([
    getMonthlyIntake(),
    getMonthlyResolutionRate(),
    getMonthlyActivities(),
  ]);

  return (
    <>
      <PageTitle>Tren Waktu &amp; Perbandingan Periode</PageTitle>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        <ChartCard title="Keluhan Masuk vs % Penyelesaian" hint="(per bulan)" size="lg">
          <MixedBarLineChart
            labels={intake.months}
            bar={{ label: "Keluhan Masuk", color: "gold", values: intake.values }}
            line={{ label: "% Penyelesaian", color: "primary", values: rate.values }}
          />
        </ChartCard>
        <ChartCard title="Aktivitas Penanganan" hint="(update per bulan)" size="lg">
          <LineChart
            labels={activities.months}
            values={activities.values}
            label="Aktivitas Update"
            lineColor="blue"
          />
        </ChartCard>
      </div>

      <NoteAlert>
        Memakai relasi peran-ganda <b>Dim_Tanggal</b>: garis &ldquo;Keluhan Masuk&rdquo; lewat{" "}
        <b>Tgl_Wktu_Pngduan</b> (Registrasi), garis &ldquo;Aktivitas&rdquo; lewat{" "}
        <b>Tgl_Update</b> (UpdateLog).
      </NoteAlert>
    </>
  );
}
