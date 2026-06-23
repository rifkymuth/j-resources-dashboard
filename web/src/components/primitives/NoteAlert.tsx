import type { ReactNode } from "react";

interface NoteAlertProps {
  icon?: string;
  children: ReactNode;
}

export function NoteAlert({ icon = "💡", children }: NoteAlertProps) {
  return (
    <div
      className="mt-3 rounded-lg px-[9px] py-[9px] text-[11.5px]"
      style={{
        background: "#fff8e6",
        border: "1px solid #f0e0a8",
        color: "#6b5a16",
      }}
    >
      {icon} {children}
    </div>
  );
}
