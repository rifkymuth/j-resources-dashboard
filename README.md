# J-Resources Dashboard — GRM (Grievance Redress Mechanism)

Dashboard for PT J-Resources Bolaang Mongondow's GRM program. Indonesian language. Mockup data only at this milestone.

## Repo Layout

```
.
├── docs/    # Blueprint (.docx) and visual baseline (single-file HTML mockup)
├── web/     # Next.js 16 App Router + TypeScript + Tailwind v4
├── api/     # (placeholder) future GraphQL + Postgres server
└── packages/  # (future) shared types between web and api
```

This is an npm workspace monorepo.

## Develop

```powershell
npm install           # one-time, from repo root
npm run dev           # starts web/ on http://localhost:3000
```

The dev server hot-reloads. The root `/` redirects to `/kpi-eksekutif`.

## Build

```powershell
npm run build         # production build of web/
npm run start         # serve the build
```

## Roadmap

This is **milestone 1** — Next.js scaffold + HTML-to-component refactor with hardcoded data.

Next milestones (see `docs/` and the in-repo TODO comments):

1. `/api`: Pothos + Prisma + GraphQL Yoga + Postgres. Dimensional model mirroring the DAX-style comments in the mockup.
2. Replace `web/src/lib/data/*` constants with GraphQL queries (signatures stay identical — fetcher abstraction is the swap point).
3. Wire `<FilterChips>` to URL `searchParams` and propagate to fetchers.
4. Real geographic map (MapLibre GL JS) for `/peta-spasial`.
5. Auth via NextAuth v5 (GRM data is PII-sensitive).
