# CSP Operations — Housing & De-escalation (Assessment v1.0)

**Status:** **Implemented** (backend POC) — see `docs/csp-operations-frontend-integration.md` and migration `20261226180000_add_csp_operations_housing_deescalation`.

**Scope:** Extend the existing **Correctional Operations** POC (today: `CSP_SCHEDULE` — staff scheduling + call-offs in `boxhub-nest-api`) with **Housing Dashboard** and **De-escalation Management**. Frontend is a **separate repository** (see `docs/csp-schedule-frontend-cursor-agent.md`); this document covers API + integration contracts.

---

## 1. Existing architecture assessment

### Backend (`boxhub-nest-api`)

| Layer | Current state |
|-------|----------------|
| Framework | NestJS 9, modular `src/apps/*` |
| API | **GraphQL** at `/graphql` (`autoSchemaFile`), guards `JwtAuthGuard` + `AppPermissionGuard` + `@RequireApp('APP_CODE')` |
| ORM | Prisma 5 + PostgreSQL |
| Auth | JWT; `User.apps[]` from `UserAppAccess`; login mutations in `src/core/auth/` |
| Real-time | `installSubscriptionHandlers: true` in Apollo — **no `@Subscription` resolvers in repo** |
| Cache | Redis module present |
| REST | Used for uploads/public org site; **CSP vertical is GraphQL-only** |
| Tests | Jest; CSP has `*.util.spec.ts`; no GraphQL E2E harness yet (`scheduling.md`) |
| Migrations | `prisma/migrations/`; deploy via `prisma migrate deploy` |
| Seeds | `prisma/seed.apps.ts`, `prisma/seed.csp-schedule.ts`, synthetic fixtures gitignored |

### Correctional scheduling (today)

- Module: `src/apps/csp-schedule/`
- App code: **`CSP_SCHEDULE`**
- Scope: **`CspScheduleUnit`** (e.g. `csp-demo`), timezone per unit, roles `UNIT_ADMIN | SCHEDULER | EMPLOYEE | VIEWER`
- Domain: months/revisions, assignments, absences (call-offs), replacements, coverage, audit (`CspScheduleAuditEvent`)
- Recent: draft clones published revision for live call-offs (`csp-revision-clone.util.ts`)

### What does **not** exist

- No **Inmate** registry, housing hierarchy, accountability snapshots, de-escalation requests, or TV display profiles.
- **“Pod” in scheduling** = **staff team** (`CspScheduleTeam`, e.g. `a-pod`), **not** inmate housing Pod — **naming collision**; code must use distinct models (`CspHousingPod` vs `CspScheduleTeam`).

### Frontend (expected, not in this repo)

- Next.js App Router, Tailwind, GraphQL client — per `csp-schedule-frontend-cursor-agent.md`.
- Navigation today: Monthly Schedule, Call-offs, Daily Roster, Coverage (planned).
- **New:** Housing, De-escalation, TV Display routes in the **same** app shell.

### Reusable patterns to copy

| Pattern | Reference |
|---------|-----------|
| Facility/unit scope + RBAC | `csp-schedule-access.service.ts` |
| Audit trail | `CspScheduleAuditEvent` |
| Status enums + validated transitions | Call-off / revision status handling |
| Timezone / operational date | `csp-time.util.ts` |
| Public read-only token surface | `data-audit-share` (unguessable token, no JWT) |
| Synthetic seeds | `seed.csp-schedule.ts`, academy `fictional-profiles.fixture.ts` |

### Conflict / regression risks

- Renaming or overloading **`CSP_SCHEDULE`** app semantics without versioning could break existing clients — prefer **additive** app/roles.
- Staff **Employee** (`CspScheduleEmployee`) must **not** be reused for **Inmate** — separate registry per spec.
- TV privacy: must not leak inmate PII on token/display endpoints.

---

## 2. Proposed module structure (NestJS)

Single product line under `src/apps/csp-operations/` (or split subfolders if preferred):

```
src/apps/csp-operations/
  csp-operations.module.ts          # imports submodules, registered in app.module.ts
  csp-facility-access.service.ts    # shared facility scope + roles (extends schedule unit link)
  housing/
    housing.module.ts
    housing.resolver.ts
    housing.service.ts
    accountability.service.ts
    dto/
    types/
    utils/                          # duration calc, headcount aggregation
  deescalation/
    deescalation.module.ts
    deescalation.resolver.ts
    deescalation.service.ts
    deescalation-lifecycle.util.ts  # status transition matrix
    dto/
    types/
  display/
    display.module.ts
    display.resolver.ts               # authenticated CRUD for profiles
    display-public.resolver.ts        # token-only aggregate payloads (no PII)
    display.service.ts
```

**Integration with schedule:** `CspOperationsFacility.scheduleUnitId` → optional FK to `CspScheduleUnit` for shift templates and handoff context (no duplicate shift engine).

**Do not duplicate:** `AuthModule`, `PrismaService`, JWT guards, user table.

---

## 3. Proposed Prisma schema changes (prefix `Csp` for cohesion)

All entities scoped by **`facilityId`** (configurable hierarchy). Link facility 1:1 to existing schedule unit for POC.

### Core facility & config

- `CspOperationsFacility` — code, name, timezone, `scheduleUnitId?`, settings JSON
- `CspFacilityMember` — `facilityId`, `userId`, `role` (enum below)
- `CspAdministrativeArea` — non-housing areas (Intake, etc.): `facilityId`, `code`, `label`, `areaType`

### Housing hierarchy (configurable)

- `CspHousingPod` — `facilityId`, `code`, `label`, `sortOrder`, `active`
- `CspHousingDayroom` — `podId`, `code`, `label`, `sortOrder`
- `CspHousingTier` — `dayroomId`, `code`, `label`, `tierKind` (`LOWER` | `UPPER` | `OTHER`)
- `CspHousingCell` — `tierId`, `code`, `label`, `capacity`

### Inmate & assignment

- `CspInmate` — `facilityId`, `institutionalId` (string, unique per facility), `firstName`, `lastName`, `recordStatus`, timestamps, `archivedAt?`
- `CspHousingAssignment` — `inmateId`, `cellId`, `startedAt`, `endedAt?`, `verifiedAt?`, `verifiedByUserId?`, note; **partial unique**: one active assignment per inmate (`endedAt IS NULL`)
- `CspInmateTemporaryStatus` — `inmateId`, `statusKind` (On-Ground / Off-Ground / etc.), `effectiveAt`, `endedAt?`, `note` — **does not** end housing assignment

### Accountability (reporting snapshots)

- `CspAccountabilitySnapshot` — `facilityId`, `capturedAt`, `onGround`, `offGround`, `headcount`, `unverifiedCount`, `reconciliationRequired`, `source` (manual | import | calculated), metadata JSON

### De-escalation

- `CspDeescalationRequest` — `facilityId`, `publicId` (human-readable), `inmateId`, `status`, `requestedAt`, `requestedByUserId`, `assignedTeamId?`, `reviewedAt?`, `completedAt?`, `createdShiftCode?`, `responsibleTeamNote`, lock fields
- `CspDeescalationRequestEvent` — `requestId`, `fromStatus`, `toStatus`, `actorUserId`, `occurredAt`, `note?`, payload JSON
- `CspDeescalationQueue` — **view/materialized by status** (no separate table required for POC; optional `queuePosition` only if institutional rules need it — spec says no auto-prioritization)
- `CspShiftHandoff` — `facilityId`, `fromShiftTemplateId`, `toShiftTemplateId`, `handoffAt`, `acknowledgedByUserId?`, `acknowledgedAt?`, `requestIds` via join table `CspShiftHandoffRequest`

### Display (TV)

- `CspDisplayProfile` — name, `facilityId`, theme, timezone, refreshSeconds, privacyMode enum, `active`, scopes JSON
- `CspDisplaySession` — `profileId`, `token` (opaque), `expiresAt`, `revokedAt?`, `lastSyncAt?`

### Enums (draft)

- `CspFacilityRole`: `FACILITY_ADMIN`, `HOUSING_ADMIN`, `HOUSING_VIEWER`, `DEESCALATION_COORDINATOR`, `DEESCALATION_VIEWER`, `DISPLAY_OPERATOR`
- `CspInmateRecordStatus`: `ACTIVE`, `INACTIVE`, `ARCHIVED`
- `CspDeescalationStatus`: spec lifecycle values
- `CspTemporaryStatusKind`: `ON_GROUND`, `OFF_GROUND`, …
- `CspDisplayPrivacyMode`: `AGGREGATE_ONLY`, `DE_IDENTIFIED_DEMO`, …

### App registry

- Add app **`CSP_OPERATIONS`** (or extend description of `CSP_SCHEDULE` to “Correctional Operations”) — **decision needed** (see §10).

---

## 4. Entity relationship diagram

```mermaid
erDiagram
  CspOperationsFacility ||--o| CspScheduleUnit : scheduleUnit
  CspOperationsFacility ||--o{ CspFacilityMember : members
  CspOperationsFacility ||--o{ CspHousingPod : pods
  CspOperationsFacility ||--o{ CspAdministrativeArea : areas
  CspOperationsFacility ||--o{ CspInmate : inmates
  CspOperationsFacility ||--o{ CspDeescalationRequest : requests
  CspOperationsFacility ||--o{ CspDisplayProfile : displays
  CspOperationsFacility ||--o{ CspAccountabilitySnapshot : snapshots

  CspHousingPod ||--o{ CspHousingDayroom : dayrooms
  CspHousingDayroom ||--o{ CspHousingTier : tiers
  CspHousingTier ||--o{ CspHousingCell : cells

  CspInmate ||--o{ CspHousingAssignment : assignments
  CspHousingCell ||--o{ CspHousingAssignment : cell
  CspInmate ||--o{ CspInmateTemporaryStatus : temporary

  CspInmate ||--o{ CspDeescalationRequest : subject
  CspDeescalationRequest ||--o{ CspDeescalationRequestEvent : events
  CspShiftHandoff ||--o{ CspShiftHandoffRequest : links
  CspDeescalationRequest ||--o{ CspShiftHandoffRequest : handoff

  CspDisplayProfile ||--o{ CspDisplaySession : sessions
```

---

## 5. API contract proposal (GraphQL, English operation names)

Guard pattern: `JwtAuthGuard` + `@RequireApp('CSP_OPERATIONS')` (or chosen app code). Facility scoping on every input: `facilityCode` or `facilityId`.

### Shared

| Operation | Type | Description |
|-----------|------|-------------|
| `cspOperationsContext` | Query | Facility, role, feature flags, timezone (extend `cspUnitContext` pattern) |

### Housing

| Operation | Type | Description |
|-----------|------|-------------|
| `cspHousingDashboard` | Query | Pod → Dayroom → Tier → cells + occupancy + verification flags |
| `cspHousingPods` | Query | Config tree for admin |
| `cspInmates` | Query | Paginated search (authorized roles only) |
| `cspInmate` | Query | Detail + current assignment + temp status |
| `cspAssignInmateHousing` | Mutation | End prior + start new (transaction) |
| `cspSetInmateTemporaryStatus` | Mutation | Independent of assignment |
| `cspRecordAccountabilitySnapshot` | Mutation | Manual/captured totals |
| `cspAccountabilitySummary` | Query | Latest snapshot + freshness metadata |

### De-escalation

| Operation | Type | Description |
|-----------|------|-------------|
| `cspDeescalationRequests` | Query | Filter by status, search, pagination |
| `cspDeescalationRequest` | Query | Detail + event history |
| `cspCreateDeescalationRequest` | Mutation | REQUESTED |
| `cspTransitionDeescalationRequest` | Mutation | Validated status change + event row |
| `cspAcknowledgeShiftHandoff` | Mutation | Links requests pending handoff |
| `cspDeescalationMetrics` | Query | Aggregates for reporting |

### Display (TV)

| Operation | Type | Description |
|-----------|------|-------------|
| `cspDisplayProfiles` | Query | Admin |
| `cspUpsertDisplayProfile` | Mutation | Admin |
| `cspCreateDisplaySession` | Mutation | Issues token |
| `cspDisplayBoardPublic` | Query | **No JWT** — token arg; aggregate-only payload |

### Schedule integration (existing — unchanged)

Keep all `cspSchedule*` / `cspCallOffs*` operations; regression suite in CI.

**Shift labels:** Map facility `CspScheduleShiftTemplate` codes to Day / Swing / Graves via seed config or relabel templates — no new shift table required for POC.

---

## 6. Frontend route and component structure (separate app)

Base: existing admin shell (`csp-schedule-web` → rename **csp-operations-web** optional).

| Route | Section |
|-------|---------|
| `/schedule/*` | Existing scheduling + call-offs |
| `/housing` | Pod selector, dashboard grid |
| `/housing/inmates/[id]` | Assignment history (authorized) |
| `/housing/accountability` | Summaries + snapshot capture |
| `/de-escalation` | Queue tabs (New, Waiting, In Progress, …) |
| `/de-escalation/requests/[id]` | Detail + history + handoff |
| `/display/[profileSlug]` | Fullscreen TV mode |
| `/display/session/[token]` | Public board (no auth) |

Components per spec, aligned to names in §7 of product doc — wire to GraphQL hooks; palette tokens in Tailwind theme extension.

**Employee vs admin:** Inmates and de-escalation detail only on authorized roles; TV uses public query only.

---

## 7. Migration strategy

1. **Single migration** `add_csp_operations_housing_deescalation` — all new tables/enums; no changes to existing CSP schedule tables except optional nullable FK on facility → unit.
2. Local: `npm run prisma:migrate` (dev only).
3. VPS: `prisma migrate deploy` via existing deploy workflow.
4. **Seed:** `prisma/seed.csp-operations-synthetic.ts` — fictional facility “North Ridge CC” (names like academy fixtures), 2 pods, varied dayrooms/tiers/cells, 30–50 inmates, sample requests; **no real PII**.
5. Register `npm run seed:csp-operations` + document in `AGENTS.md`.
6. **Rollback plan:** migration is additive; rollback = deploy previous image + avoid dropping tables until approved.

---

## 8. Security considerations

| Topic | Approach |
|-------|----------|
| RBAC | `CspFacilityMember` + server asserts on every resolver |
| Least privilege | Separate VIEWER vs ADMIN; de-escalation notes field-level length limits |
| TV / public | Token entropy, TTL, revoke; **aggregate-only** schema for `cspDisplayBoardPublic` |
| Audit | Mirror `CspScheduleAuditEvent` → `CspOperationsAuditEvent` (shared or per-domain) |
| PII | No inmate names in display public; no export mutations without admin role |
| Concurrency | `lockVersion` on request rows (same as schedule revisions) |
| Input | class-validator on all inputs; lifecycle transitions in service layer only |
| Seeds/logs | Synthetic only; assert no fixture commits with real IDs |

---

## 9. Implementation phases (aligned with spec §13)

| Phase | Deliverable | Regression |
|-------|-------------|------------|
| **1** | This assessment approved | — |
| **2** | Prisma + migration + synthetic seed | `yarn ci` |
| **3** | Housing module (CRUD config optional POC: read-only tree from seed) + dashboard query + assignment mutations | `csp-*` tests |
| **4** | Housing UI + TV public query (polling) | Manual |
| **5** | De-escalation module + lifecycle util + tests | — |
| **6** | De-escalation UI + handoff | — |
| **7** | Cross-links: dashboard aggregate “open support requests” count; shared inmate picker | Schedule smoke |
| **8** | Docs, security checklist, expand Jest coverage | Full `yarn ci` |

**Real-time (spec §10):** **Phase 4+** use **polling** (`refreshInterval` from `CspDisplayProfile`) — matches codebase (no subscriptions). Optional later: GraphQL subscription for `accountabilityUpdated` with auth.

---

## 10. Unresolved requirements and assumptions

| # | Question | Proposed default |
|---|----------|------------------|
| 1 | Single app code `CSP_SCHEDULE` vs new `CSP_OPERATIONS`? | **`CSP_OPERATIONS`** grants all three areas; keep `CSP_SCHEDULE` alias in JWT for backward compat 90 days |
| 2 | One facility = one `CspScheduleUnit`? | **Yes** for POC (`csp-demo`) |
| 3 | Staff shift names 1st/2nd/3rd vs Day/Swing/Graves? | **Relabel templates** in seed for facility demo |
| 4 | `DeescalationQueue` table? | **Query by status** unless queue ordering is required institutionally |
| 5 | Clinical/medical fields? | **Excluded** — admin notes only, max length |
| 6 | Inmate ↔ housing assignment when request open? | **No automatic change** (spec §6) |
| 7 | Frontend repo name/location? | Assume sibling app; agent doc to be updated after approval |
| 8 | Institutional approval for production? | **POC synthetic only** until sign-off |
| 9 | `cspUpdateAbsence` / remove call-off? | Out of scope for this feature; track separately |
| 10 | Multi-facility users? | **Yes** — `facilityCode` on each operation; member per facility |

---

## Approval gate

Do **not** merge schema or module code until stakeholders confirm:

- [ ] App code strategy (#1)
- [ ] Prisma model names and facility ↔ schedule link
- [ ] GraphQL operation naming prefix (`cspHousing*` / `cspDeescalation*`)
- [ ] TV privacy payload shape (aggregates only)
- [ ] Phase order (housing before de-escalation vs parallel)

After approval, implementation proceeds incrementally with `yarn ci` after each phase.