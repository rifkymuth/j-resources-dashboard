import type { HTMLAttributes, ReactNode } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function Card({ children, className = "", ...rest }: CardProps) {
  return (
    <div
      {...rest}
      className={[
        "rounded-[10px] border border-line bg-panel px-[14px] py-[13px] shadow-panel",
        className,
      ].join(" ")}
    >
      {children}
    </div>
  );
}
