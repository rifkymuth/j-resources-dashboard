import type { KecamatanBubble } from "@/types/chart-data";

/**
 * Single circular bubble positioned by CSS percentage on the parent MapBox.
 * Label sits below the bubble. Numeric count is centered inside the circle.
 */
export function MapBubble({ left, top, size, label, count }: KecamatanBubble) {
  return (
    <div
      className="absolute flex items-center justify-center rounded-full text-[14px] font-bold text-white"
      style={{
        left: `${left}%`,
        top: `${top}%`,
        width: size,
        height: size,
        background: "rgba(31, 111, 84, 0.55)",
        border: "2px solid #ffffff",
        transform: "translate(-50%, -50%)",
      }}
    >
      {count}
      <div
        className="absolute text-[10px] font-semibold text-[#3a4a52]"
        style={{ top: "100%", marginTop: 4 }}
      >
        {label}
      </div>
    </div>
  );
}
