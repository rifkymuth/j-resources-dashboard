import { Card } from "./Card";
import type { KpiTone, KpiValue } from "@/types/kpi";

const TONE_CLASS: Record<KpiTone, string> = {
  default: "text-ink",
  good: "text-primary",
  warn: "text-amber",
  bad: "text-red",
  blue: "text-blue",
};

export function KpiCard({ label, value, sub, tone = "default" }: KpiValue) {
  return (
    <Card>
      <div className="text-[11px] font-semibold uppercase tracking-[0.3px] text-muted">
        {label}
      </div>
      <div
        className={[
          "mt-1 text-[26px] font-extrabold leading-none",
          TONE_CLASS[tone],
        ].join(" ")}
      >
        {value}
      </div>
      {sub && <div className="mt-[5px] text-[11px] text-muted">{sub}</div>}
    </Card>
  );
}
