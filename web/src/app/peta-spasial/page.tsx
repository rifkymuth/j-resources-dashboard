import { ChartCard } from "@/components/primitives/ChartCard";
import { HorizontalBarChart } from "@/components/charts/HorizontalBarChart";
import { MapBox } from "@/components/primitives/MapBox";
import { MapBubble } from "@/components/primitives/MapBubble";
import { NoteAlert } from "@/components/primitives/NoteAlert";
import { PageTitle } from "@/components/primitives/PageTitle";
import { getGeoBubbles, getKecamatanTotals, getTopDesa } from "@/lib/data";

export default async function Page() {
  const [bubbles, kecamatanTotals, topDesa] = await Promise.all([
    getGeoBubbles(),
    getKecamatanTotals(),
    getTopDesa(),
  ]);

  return (
    <>
      <PageTitle>Peta Spasial — Sebaran Keluhan per Wilayah</PageTitle>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-[2fr_1fr]">
        <ChartCard title="Peta Sebaran" hint="(ukuran gelembung = jumlah kasus)">
          <MapBox>
            {bubbles.map((b) => (
              <MapBubble key={b.label} {...b} />
            ))}
          </MapBox>
        </ChartCard>
        <ChartCard title="Kasus per Kecamatan" size="lg">
          <HorizontalBarChart data={kecamatanTotals} barColor="primary-2" />
        </ChartCard>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3">
        <ChartCard title="Kasus per Desa" hint="(Top 10)">
          <HorizontalBarChart data={topDesa} barColor="teal" />
        </ChartCard>
      </div>

      <NoteAlert icon="⚠️">
        Peta gelembung di atas ilustratif. Di Power BI, visual <b>Map/Azure Map</b> butuh kolom
        geografis: set <b>Desa</b>/<b>Kecamatan</b> sebagai Data Category = <i>Place/City</i>,
        atau tambahkan kolom <b>Latitude/Longitude</b> per desa untuk akurasi.
      </NoteAlert>
    </>
  );
}
