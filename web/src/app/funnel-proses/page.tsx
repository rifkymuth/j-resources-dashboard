import { ChartCard } from "@/components/primitives/ChartCard";
import { DoughnutChart } from "@/components/charts/DoughnutChart";
import { HorizontalBarChart } from "@/components/charts/HorizontalBarChart";
import { KpiCard } from "@/components/primitives/KpiCard";
import { NoteAlert } from "@/components/primitives/NoteAlert";
import { PageTitle } from "@/components/primitives/PageTitle";
import { getFunnelStages, getKpiFunnel, getSlaBreakdown } from "@/lib/data";

export default async function Page() {
  const [kpi, funnel, sla] = await Promise.all([
    getKpiFunnel(),
    getFunnelStages(),
    getSlaBreakdown(),
  ]);

  return (
    <>
      <PageTitle>Funnel Proses — dari Penerimaan hingga Penutupan</PageTitle>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <KpiCard {...kpi.pengaduanBaru} />
        <KpiCard {...kpi.slaTepatWaktu} />
        <KpiCard {...kpi.mediasi} />
        <KpiCard {...kpi.eskalasiLitigasi} />
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-[2fr_1fr]">
        <ChartCard title="Funnel Status" hint="(urut alur kerja)" size="lg">
          <HorizontalBarChart
            data={funnel.map((s) => ({ label: s.label, value: s.value }))}
            barColor={funnel.map((s) => s.color)}
          />
        </ChartCard>
        <ChartCard title="SLA Respon Pertama" size="lg">
          <DoughnutChart data={sla.data} colors={sla.colors} legend="bottom" cutout="60%" />
        </ChartCard>
      </div>

      <NoteAlert>
        Funnel memakai <b>Dim_Status[Urutan]</b> sebagai urutan tahap. Karena tiap kasus hanya
        punya 1 status terkini, funnel ini menampilkan &ldquo;di mana kasus berhenti&rdquo;, bukan
        akumulasi tahap.
      </NoteAlert>
    </>
  );
}
