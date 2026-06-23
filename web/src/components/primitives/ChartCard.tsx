import type { ReactNode } from "react";

import { Card } from "./Card";

type ChartCardSize = "sm" | "md" | "lg";

const SIZE_HEIGHT: Record<ChartCardSize, string> = {
  sm: "h-[190px]",
  md: "h-[230px]",
  lg: "h-[300px]",
};

interface ChartCardProps {
  title: string;
  hint?: string;
  size?: ChartCardSize;
  children: ReactNode;
}

/**
 * Card with a small bold title (optional muted hint) and a fixed-height
 * canvas wrapper. The wrapper provides `position: relative` and a height,
 * which is what Chart.js needs for responsive sizing.
 */
export function ChartCard({ title, hint, size = "md", children }: ChartCardProps) {
  return (
    <Card>
      <h3 className="m-0 mb-2 text-[12.5px] font-bold text-ink">
        {title}
        {hint && <span className="ml-1 text-[10.5px] font-normal text-muted">{hint}</span>}
      </h3>
      <div className={["relative", SIZE_HEIGHT[size]].join(" ")}>{children}</div>
    </Card>
  );
}
