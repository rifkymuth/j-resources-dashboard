import type { ReactNode } from "react";

export function PageTitle({ children }: { children: ReactNode }) {
  return (
    <p className="m-0 mb-[10px] text-[15px] font-bold text-primary">{children}</p>
  );
}
