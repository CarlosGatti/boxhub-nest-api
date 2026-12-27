# CSP Operations — Frontend GraphQL Integration

Implemented API in `boxhub-nest-api` (NestJS GraphQL). **Separate** from `CSP_SCHEDULE` app permissions.

## Authentication

- **JWT** on all operations except `cspDisplayBoard`.
- Header: `Authorization: Bearer <token>`
- App access: user `apps` must include **`CSP_OPERATIONS`** (not granted by `CSP_SCHEDULE` alone).
- Facility RBAC: user must be `CspFacilityMember` for `facilityCode`.

## Context

```graphql
query OperationsContext($facilityCode: String!) {
  cspOperationsContext(facilityCode: $facilityCode) {
    facilityCode
    facilityName
    timezone
    role
    canManageHousing
    canViewHousing
    canManageDeescalation
    canManageDisplay
    canViewPorters
    canManagePorterPositions
    canManagePorterAssignments
    canManagePorterCalendar
    scheduleUnitCode
  }
}
```

POC facility code: **`north-ridge-demo`** (after `npm run seed:csp-operations`).

Synthetic scale: **Alpha Pod only** — 8 Dayrooms, **124** Inmates (institution has 8 Pods Alpha→Fox; other Pods not seeded).

## Housing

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
            capacity
            occupied
          }
        }
      }
    }
  }
}

query Inmates($input: CspInmatesQueryInput!) {
  cspInmates(input: $input) {
    total
    skip
    take
    items {
      id
      institutionalId
      firstName
      lastName
      recordStatus
      currentTemporaryStatus
      currentAssignment {
        cellCode
        podLabel
        durationDays
        verifiedAt
      }
    }
  }
}
```

Mutations: `cspUpsertInmate`, `cspAssignInmateHousing`, `cspSetInmateTemporaryStatus`.

Pagination: `skip` / `take` (max 100). Search: `search` on institutional ID or name.

## Accountability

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

mutation RecordSnapshot($input: CspRecordAccountabilitySnapshotInput!) {
  cspRecordAccountabilitySnapshot(input: $input) {
    headcount
    onGround
    offGround
  }
}
```

## De-escalation

```graphql
query DeescalationQueue($input: CspDeescalationRequestsQueryInput!) {
  cspDeescalationRequests(input: $input) {
    total
    items {
      publicId
      status
      lockVersion
      requestedAt
      ageHours
      inmateInstitutionalId
      inmateDisplayName
      assignedTeamLabel
      events { fromStatus toStatus occurredAt note }
    }
  }
}

mutation CreateRequest($input: CspCreateDeescalationRequestInput!) {
  cspCreateDeescalationRequest(input: $input) {
    id
    publicId
    status
    lockVersion
  }
}

mutation Transition($input: CspTransitionDeescalationRequestInput!) {
  cspTransitionDeescalationRequest(input: $input) {
    status
    lockVersion
  }
}
```

Waiting list: query with `statuses: [WAITING]` (no separate queue table).

Errors:

- `LOCK_VERSION_MISMATCH` — refresh request, retry with new `lockVersion`.
- Invalid transition — `400` with message `Invalid status transition …`.

Handoff: `cspAcknowledgeShiftHandoff` with `handoffId` (optional create) and `requestIds`.

Metrics: `cspDeescalationMetrics`.

## Display (TV)

1. Admin (JWT + `CSP_OPERATIONS` + display role): `cspCreateDisplaySession` → **`sessionToken`** (shown once).
2. TV client: poll **`cspDisplayBoard(sessionToken)`** — **no JWT**.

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
    openDeescalationCount
    waitingListCount
    accountability {
      onGround
      offGround
      headcount
      unverifiedCount
    }
  }
}
```

No inmate names or institutional IDs on the board payload.

Revoke: `cspRevokeDisplaySession`. Profiles: `cspDisplayProfiles` / `cspUpsertDisplayProfile`.

## Facility roles

| Role | Housing write | De-escalation write | Display admin |
|------|---------------|---------------------|---------------|
| FACILITY_ADMIN | yes | yes | yes |
| HOUSING_ADMIN | yes | read | no |
| HOUSING_VIEWER | read | read | no |
| DEESCALATION_COORDINATOR | read | yes | no |
| DEESCALATION_VIEWER | read | read | no |
| DISPLAY_OPERATOR | read | read | yes |

## Local setup

```bash
npm run seed:apps
npm run seed:csp-schedule    # optional link to schedule unit
npm run seed:csp-operations
```

Env: `CSP_OPERATIONS_FACILITY_CODE`, `CSP_OPERATIONS_ADMIN_EMAIL` (defaults to scheduler demo user).

## Known limitations (backend)

- Housing hierarchy CRUD via API not implemented — configuration comes from seed (synthetic).
- Shift labels follow linked `CspScheduleShiftTemplate` codes when `scheduleUnitId` is set.
- Real-time: client polling only; `refreshSeconds` on display profile / board response.