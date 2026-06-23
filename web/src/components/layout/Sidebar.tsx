"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { NAV_ITEMS } from "@/config/nav";

/**
 * Left rail navigation. Active item gets a gold left border + bold text,
 * mirroring the mockup's nav-button styling.
 */
export function Sidebar() {
  const pathname = usePathname();

  return (
    <nav className="w-[184px] flex-shrink-0 bg-sidebar py-2">
      {NAV_ITEMS.map((item) => {
        const active = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={[
              "flex w-full items-center gap-[9px] border-l-[3px] px-4 py-[11px] text-[13px]",
              active
                ? "border-gold bg-[rgba(201,162,39,0.16)] font-semibold text-white"
                : "border-transparent text-[#c7d6cf] hover:bg-[rgba(255,255,255,0.06)] hover:text-white",
            ].join(" ")}
          >
            <span className="inline-block w-4 text-center">{item.icon}</span>
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
