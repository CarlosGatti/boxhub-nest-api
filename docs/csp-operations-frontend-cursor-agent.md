# Cursor Agent — CSP Operations Frontend (Housing + De-escalation + TV Display)

Use this document in the **frontend repository** (extend the existing **CSP Schedule** app on port **3002**, or the same Next.js shell). Goal: build **administrative UX** for:

1. **Housing Dashboard** — Pod → Dayroom → Tier → Cell (synthetic POC data).
2. **De-escalation Management** — request lifecycle, waiting list, handoff.
3. **TV Display Mode** — read-only aggregate board with session token.

**All user-facing labels in professional American English.** This guide is Portuguese + technical English for agents.

Backend: **`boxhub-nest-api`** only. API reference: [`csp-operations-frontend-integration.md`](./csp-operations-frontend-integration.md).

Scheduling / Call-offs: [`csp-schedule-frontend-cursor-agent.md`](./csp-schedule-frontend-cursor-agent.md) (same nav shell).

---

## Product naming

| App code (JWT) | Feature area |
|----------------|--------------|
| `CSP_SCHEDULE` | Staff schedule, call-offs, coverage |
| `CSP_OPERATIONS` | Housing, accountability, de-escalation, display |

A user may have **one or both**. **Do not** assume schedule access grants operations access.

---

## Local URLs

| Service | URL |
|---------|-----|
| API GraphQL | `http://localhost:3000/graphql` |
| Web app | `http://localhost:3002` |
| Login | `http://localhost:3002/login` |
| TV display (example) | `http://localhost:3002/display/session/<token>` |

### Env (frontend `.env.local`)

Extend [`examples/csp-schedule-frontend.env.example`](../examples/csp-schedule-frontend.env.example):

```env
NEXT_PUBLIC_CSP_UNIT_CODE=csp-demo
NEXT_PUBLIC_CSP_FACILITY_CODE=north-ridge-demo
```

### API seed (backend)

```bash
cd boxhub-nest-api
npm run prisma:deploy
npm run seed:apps
npm run seed:csp-schedule
npm run seed:csp-operations
yarn start:dev
```

Demo user with **both** apps (after seeds): `csp.scheduler@example.com` / `CspDemo2026!`

**Housing scale (seed):** one full **Alpha Pod** — 8 Dayrooms, 124 synthetic Inmates (`SYN-ALPHA-00001` …). Facility roster is 8 Pods (Alpha through Fox); only Alpha is materialized in the DB.

---

## Terminology (UI copy — do not rename)

Use exactly: **Pod**, **Dayroom**, **Tier**, **Lower Tier**, **Upper Tier**, **Cell**, **Inmate**, **Housing Assignment**, **Intake**, **On-Ground**, **Off-Ground**, **Headcount**, **De-escalation**, **Waiting List**, **Day Shift**, **Swing Shift**, **Graves Shift**, **Shift Handoff**.

**Staff** scheduling “A Pod” team ≠ **housing** Pod — different screens.

---

## Visual system (POC)

| Token | Hex | Usage |
|-------|-----|--------|
| Background | `#0B111C` | App / TV backdrop |
| Surface | `#172131` | Cards, panels |
| Primary text | `#F8FAFC` | Headings, numbers |
| Secondary text | `#94A3B8` | Hints, metadata |
| Information | `#60A5FA` | Links, info badges |
| Success | `#4ADE80` | Verified, completed |
| Attention | `#FBBF24` | Stale data, needs review |
| Error | `#F87171` | Errors, cancelled |

- Status must include **text labels**, not color alone.
- Minimal animation; no decorative clutter.
- Enterprise density acceptable on admin; TV mode = large type.

Tailwind: extend `theme.colors.csp` or CSS variables `--csp-bg`, etc.

---

## Navigation (extend admin shell)

| Nav item | Route | Guard |
|--------|-------|--------|
| Monthly Schedule | `/schedule` | `CSP_SCHEDULE` |
| Call-offs | `/call-offs` | `CSP_SCHEDULE` |
| **Housing** | `/housing` | `CSP_OPERATIONS` + `canViewHousing` |
| **Accountability** | `/housing/accountability` | `CSP_OPERATIONS` |
| **De-escalation** | `/de-escalation` | `CSP_OPERATIONS` + read role |
| **Display setup** | `/display` | `canManageDisplay` |
| TV board | `/display/session/[token]` | Session token only (no JWT) |

On load (admin): parallel `cspUnitContext` (schedule) + `cspOperationsContext(facilityCode)`.

```graphql
query OperationsContext($facilityCode: String!) {
  cspOperationsContext(facilityCode: $facilityCode) {
    facilityName
    timezone
    role
    canManageHousing
    canManageDeescalation
    canManageDisplay
    scheduleUnitCode
  }
}
```

Redirect if `CSP_OPERATIONS` missing: explain “No facility access” (do not leak schedule data).

---

## Screen 1 — Housing Dashboard (`/housing`)

### Layout

1. **Toolbar:** facility name, last updated (`cspHousingDashboard.lastUpdatedAt`), connection indicator (client-side fetch health), optional link to open de-escalation count (`openDeescalationCount`).
2. **Pod selector** — tabs or dropdown from `pods[]`.
3. **Hierarchy grid** per selected Pod:
   - Sections: **Dayroom** headings.
   - Under each: **Lower Tier** / **Upper Tier** (use `tierKind`).
   - **Cells** as chips/cards: `code`, `occupied` / `capacity`, verification hint if any unverified inmate (from detail query).

```graphql
query HousingDashboard($input: CspFacilityScopeInput!) {
  cspHousingDashboard(input: $input) {
    facilityCode
    lastUpdatedAt
    openDeescalationCount
    pods {
      id
      code
      label
      dayrooms {
        id
        label
        tiers {
          id
          label
          tierKind
          cells {
            id
            code
            label
            capacity
            occupied
          }
        }
      }
    }
  }
}
```

Variables: `{ "input": { "facilityCode": "north-ridge-demo" } }`.

### States

- **Loading** — skeleton for Pod + cells.
- **Empty Pod** — “No Dayrooms configured.”
- **Error** — retry; 403 → “You do not have access to this facility.”

### Inmate drawer (authorized only)

Search opens **`cspInmates`** (paginated). Row click → drawer with institutional ID, assignment duration, temporary status.

```graphql
query Inmates($input: CspInmatesQueryInput!) {
  cspInmates(input: $input) {
    total
    items {
      id
      institutionalId
      firstName
      lastName
      recordStatus
      currentTemporaryStatus
      currentAssignment {
        podLabel
        cellCode
        durationDays
        verifiedAt
      }
    }
  }
}
```

**Mutations (if `canManageHousing`):**

- Assign cell: `cspAssignInmateHousing` — pick inmate + cell + `startedAt`.
- On-Ground / Off-Ground: `cspSetInmateTemporaryStatus` — does **not** change housing assignment (show both in UI).

---

## Screen 2 — Accountability (`/housing/accountability`)

Summary cards: **On-Ground**, **Off-Ground**, **Headcount**, **Unverified records**, **Reconciliation required**.

```graphql
query Accountability($input: CspFacilityScopeInput!) {
  cspAccountabilitySummary(input: $input) {
    onGround
    offGround
    headcount
    unverifiedCount
    reconciliationRequired
    snapshotCapturedAt
    snapshotSource
  }
}
```

Footer disclaimer (required copy):

> “Dashboard totals are administrative records only. They do not replace official count procedures or confirm physical presence.”

**Record snapshot** (admin): form with on/off ground counts → `cspRecordAccountabilitySnapshot`.

Show **data freshness** from `snapshotCapturedAt` or “Calculated live” when null.

---

## Screen 3 — De-escalation (`/de-escalation`)

### Tabs (query `statuses` filter)

| Tab | `statuses` |
|-----|------------|
| New Requests | `REQUESTED`, `PENDING_REVIEW` |
| Waiting List | `WAITING` |
| In Progress | `IN_PROGRESS`, `APPROVED` |
| Pending Handoff | `PENDING_HANDOFF` |
| Completed | `COMPLETED` |
| History | `CANCELLED`, `REFERRED` |

```graphql
query DeescalationList($input: CspDeescalationRequestsQueryInput!) {
  cspDeescalationRequests(input: $input) {
    total
    skip
    take
    items {
      id
      publicId
      status
      lockVersion
      requestedAt
      ageHours
      inmateInstitutionalId
      inmateDisplayName
      assignedTeamLabel
      administrativeNote
      createdShiftCode
    }
  }
}
```

**Age:** show `ageHours` as informational (“Waiting 4.2 h”) — **no** auto-priority UI.

### Create request

Modal: select inmate (from `cspInmates`), optional note → `cspCreateDeescalationRequest`.

### Detail `/de-escalation/requests/[id]`

- Timeline from `events` (refetch after transition).
- Actions dropdown mapped to allowed transitions (disable invalid client-side; server validates).
- Always send `expectedLockVersion` on `cspTransitionDeescalationRequest`.
- On `LOCK_VERSION_MISMATCH` → toast + refetch.

```graphql
mutation Transition($input: CspTransitionDeescalationRequestInput!) {
  cspTransitionDeescalationRequest(input: $input) {
    id
    status
    lockVersion
  }
}
```

### Shift handoff panel

For `PENDING_HANDOFF` items, batch select → `cspAcknowledgeShiftHandoff` with `requestIds`, optional `fromShiftCode` / `toShiftCode` (labels: Day / Swing / Graves when mapped in copy).

### Metrics strip

`cspDeescalationMetrics` — total, pending, completed, pending handoff.

**Do not** show historical frequency as a score or “deny” indicator.

---

## Screen 4 — Display admin (`/display`)

List profiles: `cspDisplayProfiles`.

Create session: choose profile → `cspCreateDisplaySession` → show **session token once** + copy link:

`{SITE_URL}/display/session/{token}`

Revoke: `cspRevokeDisplaySession`.

---

## Screen 5 — TV Display (`/display/session/[token]`)

- Fullscreen layout (`:fullscreen` API optional).
- **No JWT** — only `sessionToken` from URL.
- Poll `cspDisplayBoard(sessionToken)` every `refreshSeconds * 1000`.
- Components: `DigitalClock` (timezone from response), date, large **Headcount / On-Ground / Off-Ground**, waiting list count, open requests count.
- Show `stale` → Attention banner “Data may be outdated.”
- **Privacy:** never render inmate names on this route (API does not send them).
- Responsive: 1920×1080 and 4K — use `clamp()` for numerals.

```graphql
query DisplayBoard($sessionToken: String!) {
  cspDisplayBoard(sessionToken: $sessionToken) {
    facilityName
    timezone
    refreshSeconds
    serverTime
    lastSyncAt
    stale
    connectionOk
    waitingListCount
    openDeescalationCount
    accountability {
      headcount
      onGround
      offGround
      unverifiedCount
    }
  }
}
```

---

## Suggested folder structure

```
app/
  (admin)/
    housing/
      page.tsx
      accountability/page.tsx
    de-escalation/
      page.tsx
      requests/[id]/page.tsx
    display/
      page.tsx
    display/session/[token]/page.tsx   # TV — no auth layout
components/csp-operations/
  PodSelector.tsx
  DayroomSection.tsx
  TierSection.tsx
  HousingCellCard.tsx
  AccountabilitySummary.tsx
  DeescalationQueue.tsx
  DeescalationRequestDetail.tsx
  ShiftHandoffPanel.tsx
  DisplayBoard.tsx
  DigitalClock.tsx
  DataFreshnessIndicator.tsx
lib/csp-operations/
  graphql.ts
  use-operations-context.ts
```

Reuse existing GraphQL client + auth from schedule app.

---

## Auth checklist

- [ ] Login stores JWT; GraphQL client sends `Authorization: Bearer …`
- [ ] Check `user.apps` includes `CSP_OPERATIONS` before housing routes
- [ ] `cspOperationsContext` drives write buttons (`canManageHousing`, etc.)
- [ ] TV route does not mount auth provider requirement
- [ ] Employee schedule-only users stay on `/my-schedule` without operations nav items

---

## Example variables (synthetic POC)

```json
{
  "input": {
    "facilityCode": "north-ridge-demo",
    "skip": 0,
    "take": 25,
    "statuses": ["WAITING"]
  }
}
```

```json
{
  "input": {
    "facilityCode": "north-ridge-demo",
    "requestId": "<uuid>",
    "toStatus": "IN_PROGRESS",
    "expectedLockVersion": 1,
    "note": "Coordinator reviewed — assigning team."
  }
}
```

---

## Backend limitations (do not fake in UI)

- Housing tree **CRUD** not in API — layout from seed only.
- Waiting list = filtered requests, not a separate queue entity.
- Real-time = **polling** only.
- Clinical / medical fields intentionally absent.

---

## Agent execution order (suggested)

1. Add env + `useOperationsContext` hook.
2. Extend nav + route guards.
3. Housing dashboard (read-only) + accountability page.
4. De-escalation list + detail + transitions.
5. Display admin + TV page with poll loop.
6. Polish: theme tokens, a11y, empty/error states.
7. Cross-link schedule ↔ operations in header (two app badges if needed).

---

## Pre-push checklist

- [ ] No real inmate PII in repo, screenshots, or mocks (use SYN-* IDs).
- [ ] `.env.local` not committed.
- [ ] TV route tested without login.
- [ ] Schedule regression: employee still blocked from admin schedule routes.