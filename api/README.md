# api/ — placeholder

This folder is reserved for the future backend service.

## Planned stack

- **Postgres** — primary store.
- **Prisma** — schema + migrations + typed query client.
- **Pothos** — code-first GraphQL schema with full TS inference.
- **GraphQL Yoga** — lightweight GraphQL server (embeddable in a plain Node process).

## Planned data model (star schema, mirroring the DAX-style comments in the mockup)

**Facts**
- `Case` — id, registeredAt (Tgl_Wktu_Pngduan), closedAt, statusId, riskLevel, complaintTypeId, desaId, siteId.
- `UpdateLog` — caseId, timestamp (Tgl_Update), note, actorId.

**Dimensions**
- `DimStatus` — id, name, urutan (order), isOpen, group.
- `DimDate` — full date dim with dual role for `registeredAt` vs `updateAt`.
- `DimDesa → DimKecamatan → DimSite`.
- `DimComplaintType`.

## Query surface (initial)

One resolver per fetcher in `web/src/lib/data/`. The fetcher signatures already define the contract — they just return constants today, GraphQL queries tomorrow.

See the root `README.md` for milestone status.
