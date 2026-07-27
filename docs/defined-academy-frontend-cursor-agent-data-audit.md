# Cursor Agent Script — Data Audit Lab (Frontend)

Use this in the **RE-Quest Academy frontend repo** (`request-academy.vercel.app` or equivalent) to implement / refactor the **Data Audit Lab** end-to-end.

Backend: **`boxhub-nest-api`** → `src/apps/defined-academy/data-audit/`

---

## Read first

| Doc | Purpose |
|-----|---------|
| [`defined-academy-frontend-cursor-agent.md`](./defined-academy-frontend-cursor-agent.md) | Academy admin routes, auth, GraphQL client |
| [`defined-auth-contract-for-frontend.md`](./defined-auth-contract-for-frontend.md) | JWT + `DEFINED` app access |
| [`defined-academy-frontend-cursor-agent-data-audit-dashboard.md`](./defined-academy-frontend-cursor-agent-data-audit-dashboard.md) | Chart UX detail (donut, pie, vertical bars) |

---

## Product scope

**Data Audit Lab** = internal DEFINED admin tool that:

1. Runs read-only audits against RE-Quest public API (`/agents`)
2. Shows dashboard metrics, profiles, findings, schema fields
3. Lets admins review / annotate findings
4. Generates **share links** for stakeholders (no login — token URL)

### Personas

| Persona | Route | Auth |
|---------|-------|------|
| **DEFINED admin** | `/admin/data-audit` | JWT + `DEFINED` in token apps |
| **Stakeholder** | `/share/data-audit/[token]` | None (public query by token) |

---

## Hard constraints

1. **Never call RE-Quest public API from the browser** — only Nest GraphQL.
2. **Require `DEFINED` app** on all admin operations (same guard as other Academy admin).
3. **GraphQL `Int` variables must be numbers** — use `toInt()` helper.
4. **No global redesign** — reuse existing admin shell, tokens, typography.
5. **Isolate code** under `features/admin/data-audit/` (or equivalent).
6. **Avatar images:** RE-Quest uses **signed S3 URLs** — do NOT expect `avatarUrl` to always load. Use **initials fallback** + optional link to `https://re-quest.com/user/profile/{sourceProfileId}`.
7. **Shared reports** are scrubbed — no raw email/phone in UI copy from API.

---

## Environment

```env
NEXT_PUBLIC_GRAPHQL_URL=https://www.discart.me/graphql
NEXT_PUBLIC_API_URL=https://www.discart.me
NEXT_PUBLIC_ACADEMY_SLUG=re-quest-academy
```

Optional (avatars — only if public unsigned base exists; usually leave unset):

```env
NEXT_PUBLIC_REQUEST_MEDIA_BASE_URL=
```

---

## Suggested routes

| Route | Auth | Purpose |
|-------|------|---------|
| `/admin/data-audit` | DEFINED + JWT | Overview + run audit + distributions |
| `/admin/data-audit/profiles` | DEFINED | Searchable profile table |
| `/admin/data-audit/profiles/[id]` | DEFINED | Profile detail + findings |
| `/admin/data-audit/findings` | DEFINED | Findings inbox + status updates |
| `/admin/data-audit/schema` | DEFINED | Schema field classification |
| `/admin/data-audit/shares` | DEFINED | Share link management |
| `/share/data-audit/[token]` | **Public** | Stakeholder briefing (no sidebar) |

Use tabs or sub-nav under `/admin/data-audit` if the app prefers a single page.

---

## GraphQL operations (copy-paste)

### Overview + run audit

```graphql
query DataAuditOverview {
  dataAuditOverview {
    lastSuccessfulAuditAt
    currentStatus
    currentRunId
    overviewMetrics
    contentInsights
    latestRun {
      id
      status
      profileCount
      agentCount
      lenderCount
      discrepancyCount
      exposureFindingCount
      completedAt
      requestedByName
      requestedByEmail
    }
  }
}

mutation StartDataAuditRun {
  startDataAuditRun {
    id
    status
    startedAt
  }
}

query DataAuditRuns($take: Int) {
  dataAuditRuns(take: $take) {
    id
    status
    profileCount
    completedAt
    requestedByName
  }
}
```

### Profiles

```graphql
query DataAuditProfiles($filter: DataAuditProfilesFilterInput) {
  dataAuditProfiles(filter: $filter) {
    auditRunId
    total
    items {
      id
      sourceProfileId
      displayName
      slug
      agentType
      agencyName
      avatarUrl
      avatarPath
      isVerified
      isProfileComplete
      profileCompleteness
      hasEmail
      hasPhone
      findingCount
      highestSeverity
      cities
      clientSpecializations
    }
  }
}

query DataAuditProfile($id: Int!, $includeRaw: Boolean) {
  dataAuditProfile(id: $id, includeRaw: $includeRaw) {
    id
    sourceProfileId
    displayName
    firstName
    lastName
    slug
    agentType
    agencyName
    avatarUrl
    avatarPath
    yearsInBusiness
    yearsInArea
    contractsCompleted
    cities
    clientSpecializations
    propertyTypes
    isVerified
    isProfileComplete
    profileCompleteness
    hasEmail
    hasPhone
    hasDocumentReferences
    findings {
      id
      severity
      category
      status
      ruleCode
      title
      description
      recommendation
      fieldPath
    }
  }
}
```

**Filter variables example:**

```json
{
  "filter": {
    "search": "enciso",
    "agentType": "Agent",
    "isProfileComplete": false,
    "skip": 0,
    "take": 25
  }
}
```

### Findings

```graphql
query DataAuditFindings($filter: DataAuditFindingsFilterInput) {
  dataAuditFindings(filter: $filter) {
    total
    items {
      id
      severity
      category
      status
      ruleCode
      title
      description
      recommendation
      fieldPath
      reviewNote
      profile {
        id
        displayName
        slug
      }
    }
  }
}

mutation UpdateDataAuditFindingStatus(
  $id: Int!
  $input: UpdateDataAuditFindingStatusInput!
) {
  updateDataAuditFindingStatus(id: $id, input: $input) {
    id
    status
    reviewNote
    reviewedAt
  }
}
```

```json
{ "id": 42, "input": { "status": "REVIEWED", "reviewNote": "Checked manually" } }
```

Enums: `OPEN` | `REVIEWED` | `DISMISSED` | `RESOLVED` (confirm in schema).

### Schema fields

```graphql
query DataAuditSchemaFields($auditRunId: Int) {
  dataAuditSchemaFields(auditRunId: $auditRunId) {
    id
    fieldPath
    classification
    expectedPublic
    academyUseful
    occurrenceCount
    profileCoverage
    sampleValueMasked
    notes
  }
}

mutation UpdateDataAuditSchemaField(
  $id: Int!
  $input: UpdateDataAuditSchemaFieldInput!
) {
  updateDataAuditSchemaField(id: $id, input: $input) {
    id
    classification
    expectedPublic
    academyUseful
    notes
  }
}
```

### Share links (admin)

```graphql
query DataAuditShares($take: Int) {
  dataAuditShares(take: $take) {
    id
    auditRunId
    title
    recipientName
    shareUrl
    viewCount
    lastViewedAt
    expiresAt
    revokedAt
    isActive
    createdAt
  }
}

mutation CreateDataAuditShareLink($input: CreateDataAuditShareInput) {
  createDataAuditShareLink(input: $input) {
    id
    token
    shareUrl
    title
    expiresAt
    isActive
  }
}

mutation RevokeDataAuditShareLink($id: Int!) {
  revokeDataAuditShareLink(id: $id) {
    id
    revokedAt
    isActive
  }
}
```

**Create share input example:**

```json
{
  "input": {
    "auditRunId": 1,
    "title": "RE-Quest Directory Quality Briefing",
    "recipientName": "Leadership Team",
    "personalMessage": "Summary of our latest public API audit.",
    "inviteCtaLabel": "Explore RE-Quest Academy",
    "invitePath": "/register",
    "expiresInDays": 21
  }
}
```

`shareUrl` format from backend: `{ACADEMY_FRONTEND_URL}/share/data-audit/{token}`

### Public share (no auth)

```graphql
query DataAuditSharePublic($token: String!) {
  dataAuditSharePublic(token: $token) {
    title
    recipientName
    personalMessage
    inviteCtaLabel
    inviteUrl
    expiresAt
    report
  }
}
```

Route: `/share/data-audit/[token]` → pass `token` from URL param.

---

## TypeScript types (overviewMetrics JSON)

```ts
export type DistItem = { label: string; count: number };

export type OverviewMetrics = {
  totalProfiles: number;
  agents: number;
  lenders: number;
  profilesWithAvatar: number;
  profilesMissingAvatar: number;
  verified: number;
  incomplete: number;
  openFindings: number;
  distributions: {
    agentTypes: DistItem[];
    completeness: DistItem[];
    specializations: DistItem[];
    cities: DistItem[];
    experience: DistItem[];
    contracts: DistItem[];
    propertyTypes: DistItem[];
    findingsBySeverity: DistItem[];
    findingsBySeverityDetail: Array<{
      severity: string;
      label: string;
      color: string;
      count: number;
      percentage: number;
      meaning: string;
      examples: string;
      topRules: Array<{ code: string; title: string; count: number }>;
    }>;
    findingsCountingNote: string;
    geoMap?: { pins?: unknown[]; bounds?: unknown };
  };
};
```

Parse safely:

```ts
function parseOverviewMetrics(raw: unknown): OverviewMetrics | null {
  if (!raw || typeof raw !== 'object') return null;
  return raw as OverviewMetrics;
}
```

---

## Dashboard chart UX (summary)

Replace monochrome horizontal progress bars with chart types that match the data:

| Card | Data path | Component |
|------|-----------|-----------|
| Agent types (2 values) | `distributions.agentTypes` | Donut or stat pills — **not** progress bars |
| Profile completeness | `distributions.completeness` | KPI numbers or stacked bar |
| Top specializations | `distributions.specializations` | **Pie / donut chart** |
| Top cities | `distributions.cities` | **Vertical bar chart**, `grid-column: span 2` |
| Findings by severity | `distributions.findingsBySeverityDetail` | Colored bars using `item.color` |

Severity color fallback:

```ts
const SEVERITY_COLORS: Record<string, string> = {
  CRITICAL: '#B91C1C',
  HIGH: '#EA580C',
  MEDIUM: '#CA8A04',
  LOW: '#2563EB',
  INFO: '#64748B',
};
```

Full layout spec: [`defined-academy-frontend-cursor-agent-data-audit-dashboard.md`](./defined-academy-frontend-cursor-agent-data-audit-dashboard.md)

---

## Avatar component

```tsx
function DataAuditAvatar({
  displayName,
  avatarUrl,
  avatarPath,
  sourceProfileId,
  size = 40,
}: {
  displayName?: string | null;
  avatarUrl?: string | null;
  avatarPath?: string | null;
  sourceProfileId?: string;
  size?: number;
}) {
  const initials = (displayName ?? '?')
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('');

  // avatarUrl is often null — RE-Quest uses signed S3 URLs not available via public API
  if (avatarUrl) {
    return (
      <img
        src={avatarUrl}
        alt={displayName ?? 'Agent'}
        width={size}
        height={size}
        className="rounded-full object-cover"
      />
    );
  }

  return (
    <div
      title={avatarPath ? 'Avatar on file (signed URL not available)' : undefined}
      className="rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-medium"
      style={{ width: size, height: size, fontSize: size * 0.35 }}
    >
      {initials || '?'}
    </div>
  );
}
```

Optional external link: `https://re-quest.com/user/profile/${sourceProfileId}`

---

## Public share page (`/share/data-audit/[token]`)

Minimal layout — **no admin chrome**, no JWT.

### Sections to render from `report` JSON

```ts
type ShareReport = {
  generatedAt: string;
  auditRunId: number;
  auditCompletedAt: string | null;
  headlineMetrics: {
    totalProfiles: number;
    agents: number;
    lenders: number;
    verified: number;
    incomplete: number;
    exposureFindings: number;
    discrepancyFindings: number;
    emailExposedFlags: number;
    phoneExposedFlags: number;
  };
  distributions: OverviewMetrics['distributions'];
  findingsSummary: {
    note: string;
    bySeverity: DistItem[];
    byCategory: DistItem[];
    sourceScopeNote: string;
  };
  contentInsights: Array<{
    title?: string;
    observation?: string;
    fieldsUsed?: string[];
  }>;
  profiles: Array<{
    displayName: string | null;
    agentType: string | null;
    cities: string[];
    findingCount: number;
    highestSeverity: string | null;
    hasEmail: boolean;
    hasPhone: boolean;
  }>;
  exposureFindings: ShareFindingRow[];
  discrepancyFindings: ShareFindingRow[];
};
```

### UX

1. Header: `title`, optional `recipientName`, `personalMessage`
2. Headline KPI row from `headlineMetrics`
3. Reuse **same chart components** as admin dashboard (donut, pie, vertical bars)
4. Optional map if `distributions.geoMap.pins.length > 0`
5. Tables: exposure findings (priority), then profile directory
6. Footer CTA: `inviteCtaLabel` → `inviteUrl`
7. Error states: expired / revoked / not found (from GraphQL errors)

---

## Suggested file structure

```
features/admin/data-audit/
  api/
    queries.ts
    mutations.ts
    types.ts
  components/
    charts/
      AgentTypeDonut.tsx
      CompletenessKpi.tsx
      SpecializationsPie.tsx
      TopCitiesBarChart.tsx
      FindingsSeverityChart.tsx
    DataAuditAvatar.tsx
    RunAuditButton.tsx
    ShareLinkDialog.tsx
    ShareLinksTable.tsx
  hooks/
    useDataAuditOverview.ts
    useDataAuditProfiles.ts
  pages/
    DataAuditOverviewPage.tsx
    DataAuditProfilesPage.tsx
    DataAuditProfileDetailPage.tsx
    DataAuditFindingsPage.tsx
    DataAuditSharesPage.tsx

features/share/data-audit/
  DataAuditSharePublicPage.tsx
  useDataAuditSharePublic.ts
```

---

## Admin flows

### 1. First visit — no audit yet

- Empty state + primary button **Run New Audit**
- `startDataAuditRun` → poll `dataAuditOverview.currentStatus` until `COMPLETED` or `FAILED`

### 2. Dashboard loaded

- Show `latestRun` metadata + distribution charts
- `contentInsights` as cards below charts

### 3. Share with stakeholder

- Modal: title, recipient, message, expiry days
- `createDataAuditShareLink` → copy `shareUrl` to clipboard
- List past shares with view count + revoke action

---

## Cursor agent prompt (copy-paste)

```
Implement / refactor the Data Audit Lab frontend per
docs/defined-academy-frontend-cursor-agent-data-audit.md
(from boxhub-nest-api repo — copy or reference locally).

PHASE 1 — Dashboard charts (admin /admin/data-audit):
1. Agent types (2 values) → donut or stat pills, NOT progress bars
2. Profile completeness → KPI / stacked counts
3. Top client specializations → pie/donut chart, categorical colors
4. Top cities → vertical bar chart, grid-column span 2 on md+
5. Findings by severity → use findingsBySeverityDetail[].color from API
6. Parse overviewMetrics JSON safely with typed helpers

PHASE 2 — Profiles + avatars:
7. Add avatarUrl, avatarPath to profiles query
8. DataAuditAvatar with initials fallback (signed S3 URLs often unavailable)
9. Profile detail page with findings list

PHASE 3 — Share links:
10. Admin: create/list/revoke share links (createDataAuditShareLink, etc.)
11. Public page /share/data-audit/[token] — no auth, query dataAuditSharePublic
12. Reuse chart components on public page; scrubbed data only

Constraints:
- JWT + DEFINED app on all admin ops
- Never call re-quest.com/api from browser
- GraphQL Int vars as numbers (toInt helper)
- Recharts if already in project; else lightweight SVG
- No global redesign — match existing admin shell
```

---

## Test checklist

### Admin

- [ ] Login with user that has `DEFINED` app access
- [ ] Run audit → status transitions → dashboard populates
- [ ] Charts: donut, pie, vertical bars, severity colors (not all green)
- [ ] Profiles table: avatar initials + filters work
- [ ] Finding status update saves
- [ ] Create share link → copy URL → opens public page

### Public share

- [ ] `/share/data-audit/[token]` loads without login
- [ ] Expired / revoked token shows friendly error
- [ ] CTA links to Academy register
- [ ] No raw email/phone visible in findings text

### Regression

- [ ] User without `DEFINED` gets forbidden on admin routes
- [ ] GraphQL errors surfaced in UI (not silent fail)

---

## Backend deploy reminder (VPS)

```bash
npx prisma migrate deploy
pm2 restart khub
```

Required env on API (no `REQUEST_PUBLIC_MEDIA_BASE_URL` needed for avatars):

```env
REQUEST_PUBLIC_API_URL=https://re-quest.com/api/v1
ACADEMY_FRONTEND_URL=https://request-academy.vercel.app
```

After deploy, run a **new audit** from admin so latest metrics + avatar paths are stored.
