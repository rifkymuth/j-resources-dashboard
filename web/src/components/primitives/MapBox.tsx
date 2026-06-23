import type { ReactNode } from "react";

/**
 * 300px-tall gradient container that holds absolutely-positioned MapBubbles.
 * Placeholder for the future real map (MapLibre + GeoJSON kecamatan polygons).
 */
export function MapBox({ children }: { children: ReactNode }) {
  return (
    <div
      className="relative h-[300px] overflow-hidden rounded-lg border border-line"
      style={{
        background:
          "linear-gradient(135deg, #f3f7f6 0%, #e3edea 100%)",
      }}
    >
      {children}
    </div>
  );
}
