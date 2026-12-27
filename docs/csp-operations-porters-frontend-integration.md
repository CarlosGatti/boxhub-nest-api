# CSP Operations — Porter Management (Frontend GraphQL)

Authoritative API under `src/apps/csp-operations/porters/`. Uses **`CSP_OPERATIONS`** JWT app access plus facility role (`CspFacilityMember`).

## Permissions

| Capability | Facility roles |
|------------|----------------|
| Read (positions, assignments, history, metrics, calendar) | `FACILITY_ADMIN`, `PORTER_COORDINATOR`, `PORTER_VIEWER` |
| Write positions | `FACILITY_ADMIN`, `PORTER_COORDINATOR` |
| Create / end / replace assignments | `FACILITY_ADMIN`, `PORTER_COORDINATOR` |
| Calendar upsert / exceptions | `FACILITY_ADMIN`, `PORTER_COORDINATOR` |

`cspOperationsContext` exposes: `canViewPorters`, `canManagePorterPositions`, `canManagePorterAssignments`, `canManagePorterCalendar`.

POC data: `npm run seed:csp-operations` on facility **`north-ridge-demo`**.

## Enums

**`CspPorterAssignmentStatus`:** `ACTIVE`, `WITHDRAWN`, `COMPLETED`, `DISQUALIFIED`, `CANCELLED`

**`CspPorterAssignmentEventType`:** `ASSIGNED`, `VOLUNTARY_WITHDRAWAL`, `ADMINISTRATIVE_DISQUALIFICATION`, `ASSIGNMENT_COMPLETED`, `ASSIGNMENT_CANCELLED`, `REPLACEMENT_RECORDED`, `ADMINISTRATIVE_CORRECTION`

**`CspPorterCalendarExceptionType`:** `HOLIDAY`, `NON_WORKDAY`, `EXTRA_WORKDAY`, `CANCELLED_WORKDAY`

`configuredWorkdays` uses **ISO weekday** integers (`1` = Monday … `7` = Sunday), JSON array on `CspPorterWorkCalendarView`.

## Queries

### Positions

```graphql
query PorterPositions($input: CspFacilityScopeInput!) {
  cspPorterPositions(input: $input) {
    id
    code
    label
    description
    maxActiveAssignments
    active
    activeAssignmentCount
    vacantSlots
  }
}
```

Variables: `{ "input": { "facilityCode": "north-ridge-demo" } }`

### Assignments (paginated)

```graphql
query PorterAssignments($input: CspPorterAssignmentsQueryInput!) {
  cspPorterAssignments(input: $input) {
    total
    skip
    take
    items {
      id
      positionId
      positionCode
      positionLabel
      inmateId
      inmateInstitutionalId
      inmateDisplayName
      status
      lockVersion
      voluntaryParticipationConfirmedAt
      assignedAt
      endedAt
      endReason
      administrativeNote
      durationDays
      replacesAssignmentId
      events {
        id
        eventType
        previousStatus
        newStatus
        occurredAt
        reason
        administrativeNote
      }
    }
  }
}
```

Filters: `positionId`, `inmateId`, `statuses[]`, `search` (institutional id / position code), `skip`, `take` (max 100).

### Single assignment

```graphql
query PorterAssignment($input: CspPorterAssignmentScopeInput!) {
  cspPorterAssignment(input: $input) {
    id
    status
    lockVersion
    events { eventType occurredAt reason }
  }
}
```

`input`: `{ "facilityCode": "north-ridge-demo", "assignmentId": "<uuid>" }`

### History

Same shape as `cspPorterAssignments`; default statuses exclude `ACTIVE` unless `statuses` is provided.

### Metrics

```graphql
query PorterMetrics($input: CspFacilityScopeInput!) {
  cspPorterMetrics(input: $input) {
    activeAssignments
    vacantPositionSlots
    historicalAssignments
    voluntaryWithdrawals
    disqualifications
    completedAssignments
    calendarExceptionCount
  }
}
```

### Work calendar

```graphql
query PorterWorkCalendar($input: CspFacilityScopeInput!) {
  cspPorterWorkCalendar(input: $input) {
    id
    label
    timezone
    configuredWorkdays
    active
    isWorkdayToday
    exceptions {
      id
      date
      exceptionType
      reason
    }
  }
}
```

Returns `null` if no active calendar. **Calendar is informational** — it does not end assignments or authorize movement.

## Mutations

### Upsert position

```graphql
mutation UpsertPorterPosition($input: CspUpsertPorterPositionInput!) {
  cspUpsertPorterPosition(input: $input) {
    id
    code
    vacantSlots
  }
}
```

Example create:

```json
{
  "input": {
    "facilityCode": "north-ridge-demo",
    "code": "SYN-CUSTOM-01",
    "label": "Custom Porter (Synthetic)",
    "maxActiveAssignments": 1,
    "active": true
  }
}
```

### Create assignment

Requires `voluntaryParticipationConfirmedAt` (admin attestation timestamp).

```graphql
mutation CreatePorterAssignment($input: CspCreatePorterAssignmentInput!) {
  cspCreatePorterAssignment(input: $input) {
    id
    status
    lockVersion
  }
}
```

### End assignment

`endStatus` must be one of: `WITHDRAWN`, `COMPLETED`, `DISQUALIFIED`, `CANCELLED` (from `ACTIVE` only). `reason` is required. Pass current `lockVersion` from list/detail query.

```graphql
mutation EndPorterAssignment($input: CspEndPorterAssignmentInput!) {
  cspEndPorterAssignment(input: $input) {
    id
    status
    endedAt
    lockVersion
  }
}
```

Withdrawal example:

```json
{
  "input": {
    "facilityCode": "north-ridge-demo",
    "assignmentId": "<uuid>",
    "endStatus": "WITHDRAWN",
    "reason": "Voluntary withdrawal confirmed by coordinator.",
    "expectedLockVersion": 0
  }
}
```

### Replace assignment

Ends current assignment as `COMPLETED`, preserves history, creates new `ACTIVE` row with `replacesAssignmentId`.

```graphql
mutation ReplacePorterAssignment($input: CspReplacePorterAssignmentInput!) {
  cspReplacePorterAssignment(input: $input) {
    id
    inmateInstitutionalId
    replacesAssignmentId
    lockVersion
  }
}
```

### Upsert work calendar

```graphql
mutation UpsertPorterWorkCalendar($input: CspUpsertPorterWorkCalendarInput!) {
  cspUpsertPorterWorkCalendar(input: $input) {
    id
    configuredWorkdays
    isWorkdayToday
  }
}
```

Example:

```json
{
  "input": {
    "facilityCode": "north-ridge-demo",
    "label": "Mon–Fri (Synthetic)",
    "timezone": "America/Denver",
    "configuredWorkdays": [1, 2, 3, 4, 5],
    "active": true
  }
}
```

### Calendar exception

```graphql
mutation UpsertPorterCalendarException($input: CspUpsertPorterCalendarExceptionInput!) {
  cspUpsertPorterCalendarException(input: $input) {
    id
    exceptions { date exceptionType reason }
  }
}
```

## Errors

| HTTP / GraphQL | Meaning |
|----------------|---------|
| `403 Forbidden` | Missing `CSP_OPERATIONS`, facility membership, or porter role |
| `404 Not Found` | Wrong facility scope or unknown id |
| `409 Conflict` | `LOCK_VERSION_MISMATCH`, duplicate active inmate assignment, or position at capacity |
| `400 Bad Request` | Invalid status transition, invalid end status |

Audit actions (internal): `PORTER_ASSIGN`, `PORTER_END`, `PORTER_REPLACE`, `PORTER_POSITION_UPSERT`, `PORTER_CALENDAR_UPSERT`, `PORTER_CALENDAR_EXCEPTION`.

## Known limitations (v1)

- No automatic inmate selection or eligibility scoring.
- Position limits use `maxActiveAssignments` only (no per-shift scheduling).
- One **active** assignment per inmate (DB partial unique index).
- Calendar does not integrate with `CSP_SCHEDULE` rotations.
- Replace flow always ends prior assignment as `COMPLETED` (replacement reason captured on events).

## Synthetic seed highlights

After seed: positions `SYN-DINING-01` (2 slots, 2 active), `SYN-LAUNDRY-01` (replacement + withdrawn history), `SYN-REC-01` (vacant), calendar with 2026-12-25 `HOLIDAY` exception.