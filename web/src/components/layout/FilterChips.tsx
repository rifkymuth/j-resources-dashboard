import { DEFAULT_FILTERS, type FilterState } from "@/types/filters";

interface FilterChipsProps {
  /** Reserved for future wiring to URL search params. */
  filters?: FilterState;
}

/**
 * Display-only filter chip strip. The last chip is gold-bordered to
 * signal cross-page slicer sync (purely visual today).
 */
export function FilterChips({ filters = DEFAULT_FILTERS }: FilterChipsProps) {
  const chips: Array<{ k: string; v: string }> = [
    { k: "Periode", v: filters.period },
    { k: "Kecamatan", v: filters.kecamatan },
    { k: "Tipe Keluhan", v: filters.complaintType },
    { k: "Site", v: filters.site },
  ];

  return (
    <div className="mb-[14px] flex flex-wrap gap-2">
      {chips.map((c) => (
        <span
          key={c.k}
          className="rounded-[18px] border border-line bg-panel px-[13px] py-[5px] text-[12px] text-muted shadow-panel"
        >
          {c.k}: <b className="text-ink">{c.v}</b>
        </span>
      ))}
      <span
        className="rounded-[18px] border bg-panel px-[13px] py-[5px] text-[12px] shadow-panel"
        style={{ borderColor: "var(--color-gold)", color: "var(--color-gold)" }}
      >
        ↻ Slicer tersinkron antar halaman
      </span>
    </div>
  );
}
