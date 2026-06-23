# CLAUDE.md — J-Resources GRM Dashboard

Context for future Claude Code sessions. Keep this short and update when conventions change.

## What this is

A dashboard for **PT J-Resources Bolaang Mongondow's Grievance Redress Mechanism (GRM)** program. Five views over case-handling KPIs, funnel, aging/risk, spatial distribution, and time trends. UI language is **Indonesian** — preserve domain vocabulary verbatim (Pengaduan, Kecamatan, Desa, Mediasi, Eskalasi, Litigasi, Ditutup, Tinggi/Sedang/Rendah, etc.).

The visual baseline is `docs/GRM_Dashboard_Mockup.html` (the original single-file mockup). When in doubt about layout, colors, or labels, that file is the source of truth.

## Repo layout (npm workspace monorepo)

```
docs/    Blueprint (.docx) + the single-file HTML mockup. Reference, not built.
web/     Next.js 16 App Router + TypeScript + Tailwind v4. The only buildable app today.
api/     Placeholder. Future Pothos + Prisma + GraphQL Yoga + Postgres.
packages/  Reserved for shared types once /api lands.
```

Root `package.json` declares workspaces `["web", "api", "packages/*"]`. From repo root: `npm run dev` / `npm run build` proxy to `web/`.

## ⚠️ Next.js 16 has breaking changes

`web/AGENTS.md` (read by Claude via `web/CLAUDE.md`) warns: **this is not the Next.js in your training data**. Before editing route/layout files or touching navigation, fetching, caching, or CSS APIs, consult `web/node_modules/next/dist/docs/` — that's the version-accurate reference. Notable:
- `params` and `searchParams` are `Promise<...>` and must be awaited.
- Global `PageProps<'/route'>` and `LayoutProps<'/route'>` helpers exist — no import needed.
- Tailwind v4: theme tokens live in `globals.css` `@theme` block, **not** a `tailwind.config.ts`.

## Architecture in one diagram

```
page.tsx (Server Component)
  └─ await getXxx() from @/lib/data        ← swap point for GraphQL
       └─ returns typed constant from @/data/*.ts
  └─ renders <ChartCard>, <KpiCard>, etc.  ← @/components/primitives (server)
       └─ wraps <DoughnutChart>, etc.       ← @/components/charts ('use client')
```

**The fetcher layer (`web/src/lib/data/index.ts`) is the single GraphQL swap point.** Sixteen `async` functions take an optional `FilterState` and today return constants from `web/src/data/*.ts`. When `/api` lands, each body becomes `gqlClient.request(QUERY, { filters })` — the signatures don't change, so pages stay untouched.

## Conventions

- **Server-by-default.** `page.tsx` and primitives are Server Components. Add `'use client'` only where Chart.js / `usePathname` / state requires it (currently: every file in `web/src/components/charts/` and `Sidebar.tsx`).
- **Never import a fetcher into a Client Component.** Fetchers can only be `await`ed from `page.tsx` (or other Server Components).
- **Tailwind theme tokens** are in `web/src/app/globals.css` under `@theme`. Adding a color? Add the `--color-foo` line there; `bg-foo`, `text-foo`, `border-foo` are auto-generated.
- **Chart colors** are duplicated as a hex literal map in `web/src/components/charts/chartDefaults.ts` because Chart.js cannot read CSS variables at dataset-build time. If you change a brand color, update both.
- **Indonesian copy is data, not strings.** Treat labels in `web/src/data/*.ts` and JSX as content; don't "normalize" or translate them.
- **Filter chips are display-only today.** Every fetcher accepts `FilterState?` but ignores it. Don't remove the parameter — it's the contract for the URL-search-params wiring later.
- **Mockup data inconsistencies are intentional.** E.g. risk totals don't reconcile across charts. Preserve verbatim; the future fact-table will derive consistent numbers.

## Where things live

| Concern | Path |
|---|---|
| Routes (one folder per page) | `web/src/app/{kpi-eksekutif,funnel-proses,aging-risiko,peta-spasial,tren-waktu}/page.tsx` |
| Root layout (`lang="id"`, AppShell wrap) | `web/src/app/layout.tsx` |
| Redirect `/` → `/kpi-eksekutif` | `web/src/app/page.tsx` |
| Sidebar nav items | `web/src/config/nav.ts` (single source of truth) |
| Layout chrome | `web/src/components/layout/{Header,Sidebar,FilterChips,Footer,AppShell}.tsx` |
| Reusable UI | `web/src/components/primitives/` |
| Chart wrappers | `web/src/components/charts/` (all `'use client'`) |
| Domain types | `web/src/types/` (`domain`, `case`, `kpi`, `chart-data`, `filters`) |
| Hardcoded data | `web/src/data/` |
| Fetcher abstraction | `web/src/lib/data/index.ts` |
| Theme tokens | `web/src/app/globals.css` (`@theme` block) |

## Run / build

```powershell
# from repo root
npm install        # one-time
npm run dev        # http://localhost:3000 — redirects to /kpi-eksekutif
npm run build      # production build (verifies TS + prerenders all routes)
npm run start      # serve the build
```

All 5 routes prerender as static today (no dynamic data, no `searchParams`). Adding `searchParams` reading will opt routes into dynamic rendering — that's expected when filters are wired.

## Roadmap (TODOs not in scope yet)

1. **`/api` scaffold** — Pothos + Prisma + GraphQL Yoga + Postgres. Rationale and planned schema in `api/README.md`.
2. **Prisma star schema** — `Case` + `UpdateLog` facts; `DimStatus` (with `Urutan` + `isOpen`), `DimDate` dual-role, `DimDesa→DimKecamatan→DimSite`, `DimComplaintType`.
3. **Swap fetchers** in `web/src/lib/data/` to GraphQL queries (`graphql-request` + `graphql-codegen`, queries co-located).
4. **Wire `<FilterChips>`** to URL `searchParams`. Mechanism: each `page.tsx` reads `searchParams`, parses into `FilterState`, passes to fetchers. Avoid React Context — it would force pages to be Client Components.
5. **Real map** — MapLibre GL JS + GeoJSON polygons for Bolaang Mongondow kecamatan, replacing `<MapBox>`/`<MapBubble>`.
6. **Auth** — NextAuth v5 + OIDC (likely Microsoft Entra ID). GRM data contains PII; gate all dashboard routes via middleware.
7. **Promote `web/src/types/` → `packages/shared-types/`** once `/api` exists; both apps consume via npm-workspace path. Code is already structured for this — only the move + import path rewrites change.

## Plan archive

The Milestone 1 plan that produced the current scaffold lives at `C:\Users\Kocheng\.claude\plans\lets-do-this-1-eager-torvalds.md` (outside the repo). Useful as a record of architectural rationale.
