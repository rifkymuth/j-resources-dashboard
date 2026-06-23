/**
 * Sidebar navigation — single source of truth. Sidebar reads from here,
 * the root layout's redirect targets the first item.
 */

export interface NavItem {
  href: string;
  label: string;
  /** Unicode icon (mirrors the mockup; replace with an icon set later). */
  icon: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { href: "/kpi-eksekutif", label: "KPI Eksekutif", icon: "▣" },
  { href: "/funnel-proses", label: "Funnel Proses", icon: "⥥" },
  { href: "/aging-risiko", label: "Aging & Risiko", icon: "⧖" },
  { href: "/peta-spasial", label: "Peta Spasial", icon: "◉" },
  { href: "/tren-waktu", label: "Tren Waktu", icon: "📈" },
] as const;

export const DEFAULT_ROUTE = NAV_ITEMS[0].href;
