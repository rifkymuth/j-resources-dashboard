import type { Metadata } from "next";

import { AppShell } from "@/components/layout/AppShell";

import "./globals.css";

export const metadata: Metadata = {
  title: "Dashboard GRM — PT J-Resources Bolaang Mongondow",
  description:
    "Dashboard Grievance Redress Mechanism (GRM) — PT J-Resources Bolaang Mongondow, Sulawesi Utara.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
