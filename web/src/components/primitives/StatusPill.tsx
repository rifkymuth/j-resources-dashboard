import type { ReactNode } from "react";

type StatusTone = "red" | "amber" | "blue" | "green";

const TONE_CLASS: Record<StatusTone, string> = {
  red: "bg-[#fbe7e5] text-[#a5332b]",
  amber: "bg-[#fcefd9] text-[#9a5e10]",
  blue: "bg-[#e4eefa] text-[#27568a]",
  green: "bg-[#dff1ea] text-[#155442]",
};

interface StatusPillProps {
  tone: StatusTone;
  children: ReactNode;
}

export function StatusPill({ tone, children }: StatusPillProps) {
  return (
    <span
      className={[
        "inline-block rounded-[10px] px-2 py-[2px] text-[10.5px] font-semibold",
        TONE_CLASS[tone],
      ].join(" ")}
    >
      {children}
    </span>
  );
}
