import { ChartCard } from "@/components/primitives/ChartCard";
import { DoughnutChart } from "@/components/charts/DoughnutChart";
import { HorizontalBarChart } from "@/components/charts/HorizontalBarChart";
import { KpiCard } from "@/components/primitives/KpiCard";
import { LineChart } from "@/components/charts/LineChart";
import { NoteAlert } from "@/components/primitives/NoteAlert";
import { PageTitle } from "@/components/primitives/PageTitle";
import {
  getComplaintTypes,
  getKpiExecutive,
  getMonthlyIntake,
  getStatusBreakdown,
} from "@/lib/data";

export default async function Page() {
  const [kpi, status, types, intake] = await Promise.all([
    getKpiExecutive(),
    getStatusBreakdown(),
    getComplaintTypes(),
    getMonthlyIntake(),
  ]);

  return (
    <>
      <PageTitle>Ringkasan KPI untuk Manajemen</PageTitle>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
        <KpiCard {...kpi.totalKasus} />
        <KpiCard {...kpi.persentasePenyelesaian} />
        <KpiCard {...kpi.rataUmurKasusTerbuka} />
        <KpiCard {...kpi.kasusTerbukaLewatBatas} />
        <KpiCard {...kpi.kasusTinggi} />
        <KpiCard {...kpi.kasusBaruBulanIni} />
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-3">
        <ChartCard title="Status Kasus" hint="(per kelompok)">
          <DoughnutChart data={status.data} colors={status.colors} />
        </ChartCard>
        <ChartCard title="Keluhan per Jenis" hint="(Top 8)">
          <HorizontalBarChart data={types} barColor="primary" />
        </ChartCard>
        <ChartCard title="Tren Keluhan Masuk" hint="(per bulan)">
          <LineChart
            labels={intake.months}
            values={intake.values}
            label="Keluhan"
            lineColor="gold"
            fill
          />
        </ChartCard>
      </div>

      <NoteAlert>
        Halaman ini untuk eksekutif: enam KPI utama + tiga visual ringkas. Semua kartu memakai
        measure dari tabel <b>_Measures</b>.
      </NoteAlert>
    </>
  );
}
