import type { ReactNode } from "react";

import { FilterChips } from "./FilterChips";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";

/**
 * Three-region shell: Header on top (fixed-ish), Sidebar on the left,
 * main content area on the right with the shared filter strip above each page.
 */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <div className="flex min-h-[calc(100vh-62px)]">
        <Sidebar />
        <main className="flex-1 overflow-auto px-5 py-4">
          <FilterChips />
          {children}
          <Footer />
        </main>
      </div>
    </>
  );
}
