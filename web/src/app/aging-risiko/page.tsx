import { BarChart } from "@/components/charts/BarChart";
import { Card } from "@/components/primitives/Card";
import { ChartCard } from "@/components/primitives/ChartCard";
import { GroupedBarChart } from "@/components/charts/GroupedBarChart";
import { KpiCard } from "@/components/primitives/KpiCard";
import { OpenCasesTable } from "@/components/primitives/OpenCasesTable";
import { PageTitle } from "@/components/primitives/PageTitle";
import {
  getAgeBuckets,
  getKpiAging,
  getOpenCasesLongest,
  getRiskBuckets,
} from "@/lib/data";

export default async function Page() {
  const [kpi, risk, age, openCases] = await Promise.all([
    getKpiAging(),
    getRiskBuckets(),
    getAgeBuckets(),
    getOpenCasesLongest(),
  ]);

  return (
    <>
      <PageTitle>Aging &amp; Risiko — Pemantauan Kasus Terbuka</PageTitle>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <KpiCard {...kpi.totalTerbuka} />
        <KpiCard {...kpi.rataUmur} />
        <KpiCard {...kpi.lewat90Hari} />
        <KpiCard {...kpi.risikoTinggiTerbuka} />
        <KpiCard {...kpi.risikoSedangTerbuka} />
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-2">
        <ChartCard title="Kasus per Tingkat Risiko" hint="(total vs terbuka)">
          <GroupedBarChart
            labels={risk.map((r) => r.label)}
            series={[
              { label: "Total", color: "gray-fade", values: risk.map((r) => r.total) },
              { label: "Terbuka", color: "red", values: risk.map((r) => r.terbuka) },
            ]}
          />
        </ChartCard>
        <ChartCard title="Sebaran Umur Kasus Terbuka">
          <BarChart data={age.data} barColor={age.colors} />
        </ChartCard>
      </div>

      <div className="mt-3">
        <Card>
          <h3 className="m-0 mb-2 text-[12.5px] font-bold text-ink">
            Daftar Kasus Terbuka Terlama{" "}
            <span className="ml-1 text-[10.5px] font-normal text-muted">(perlu tindak lanjut)</span>
          </h3>
          <OpenCasesTable rows={openCases} />
          <div className="mt-1 text-[10.5px] text-muted">
            Tabel ilustratif — di Power BI memakai measure <b>Rata2 Umur Kasus Terbuka</b> &amp;
            filter <b>Dim_Status[is_Open]=TRUE</b>.
          </div>
        </Card>
      </div>
    </>
  );
}
