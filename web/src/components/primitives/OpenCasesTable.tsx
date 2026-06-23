import { StatusPill } from "./StatusPill";
import type { OpenCaseRow } from "@/types/case";
import type { RiskLevel } from "@/types/domain";

const RISK_TONE: Record<RiskLevel, "red" | "amber" | "blue" | "green"> = {
  TINGGI: "red",
  SEDANG: "amber",
  RENDAH: "green",
  KOSONG: "blue",
};

/** Map enum → label for the Jenis column (matches the mockup's friendly text). */
const TYPE_LABEL: Record<OpenCaseRow["complaintType"], string> = {
  KETENAGAKERJAAN: "Ketenagakerjaan",
  PENCEMARAN: "Pencemaran",
  PEMBEBASAN_LAHAN: "Pembebasan Lahan",
  KONFLIK_HWN: "Konflik HWN-Manusia",
  KLAIM_LOKAL_ADAT: "Klaim Lokal/Adat",
  LIMBAH: "Limbah",
  INFRASTRUKTUR: "Infrastruktur",
  LAINNYA: "Lainnya",
};

interface Props {
  rows: OpenCaseRow[];
}

export function OpenCasesTable({ rows }: Props) {
  return (
    <table className="w-full border-collapse text-[11.5px]">
      <thead>
        <tr className="text-left text-[10px] uppercase tracking-[0.3px] text-muted">
          <th className="border-b border-line py-[6px]">Nomor ID</th>
          <th className="border-b border-line py-[6px]">Desa</th>
          <th className="border-b border-line py-[6px]">Jenis</th>
          <th className="border-b border-line py-[6px]">Status</th>
          <th className="border-b border-line py-[6px]">Umur (hari)</th>
          <th className="border-b border-line py-[6px]">Risiko</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.id}>
            <td className="border-b border-line py-[6px]">{row.id}</td>
            <td className="border-b border-line py-[6px]">{row.desa}</td>
            <td className="border-b border-line py-[6px]">{TYPE_LABEL[row.complaintType]}</td>
            <td className="border-b border-line py-[6px]">
              <StatusPill tone="blue">{row.status}</StatusPill>
            </td>
            <td className="border-b border-line py-[6px]">{row.ageInDays}</td>
            <td className="border-b border-line py-[6px]">
              <StatusPill tone={RISK_TONE[row.risk]}>{row.risk}</StatusPill>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
