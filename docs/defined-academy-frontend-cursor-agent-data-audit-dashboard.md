# Cursor Agent Script — Data Audit Lab Dashboard (Frontend UX)

> **Full implementation script (API + share links + charts):**  
> [`defined-academy-frontend-cursor-agent-data-audit.md`](./defined-academy-frontend-cursor-agent-data-audit.md)

Use this doc for **chart/card UX detail** when refactoring distribution cards on `/admin/data-audit`.

Backend lives in **`boxhub-nest-api`** → `src/apps/defined-academy/data-audit/`.

---

## Goal

Replace the current **monochrome horizontal progress-bar grid** with chart types that match the data shape — easier to scan, less fatiguing for analysts.

**Do not redesign the whole admin shell** — only the distribution / insight cards on `/admin/data-audit` (or equivalent route).

---

## Backend changes already shipped

| Change | Detail |
|--------|--------|
| **Avatar paths** | `avatarPath` + `avatarUrl` on `dataAuditProfiles` and `dataAuditProfile` |
| **Relative avatar fix** | API stores `production/agents/{id}/avatar.jpg`; resolved when `REQUEST_PUBLIC_MEDIA_BASE_URL` is set on API |
| **Overview counts** | `overviewMetrics.profilesWithAvatar`, `overviewMetrics.profilesMissingAvatar` |
| **Severity colors** | `distributions.findingsBySeverityDetail[].color` (hex hint per severity) |

After API deploy + env:

```bash
# VPS — set CDN/base URL once confirmed with RE-Quest team
REQUEST_PUBLIC_MEDIA_BASE_URL=https://YOUR_CDN_BASE

pm2 restart khub
```

Then **re-run audit** from admin UI so profiles get `avatarPath` in `normalizedPayload`.

---

## GraphQL — extend overview query

```graphql
query DataAuditOverview {
  dataAuditOverview {
    lastSuccessfulAuditAt
    currentStatus
    overviewMetrics
    contentInsights
    latestRun {
      id
      profileCount
      completedAt
    }
  }
}
```

`overviewMetrics` is JSON. Shape (relevant fields):

```ts
type OverviewMetrics = {
  totalProfiles: number;
  agents: number;
  lenders: number;
  profilesWithAvatar: number;
  profilesMissingAvatar: number;
  incomplete: number;
  distributions: {
    agentTypes: Array<{ label: string; count: number }>;
    completeness: Array<{ label: string; count: number }>;
    specializations: Array<{ label: string; count: number }>;
    cities: Array<{ label: string; count: number }>;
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
  };
};
```

### Profiles list — include avatars

```graphql
query DataAuditProfiles($filter: DataAuditProfilesFilterInput) {
  dataAuditProfiles(filter: $filter) {
    total
    items {
      id
      displayName
      slug
      agentType
      avatarUrl
      avatarPath
      isProfileComplete
      findingCount
      highestSeverity
    }
  }
}
```

**Avatar fallback:** if `avatarUrl` is null but `avatarPath` exists, build client-side:

```ts
const mediaBase = process.env.NEXT_PUBLIC_REQUEST_MEDIA_BASE_URL?.replace(/\/$/, '');
const src =
  profile.avatarUrl ??
  (mediaBase && profile.avatarPath
    ? `${mediaBase}/${profile.avatarPath.replace(/^\/+/, '')}`
    : null);
```

Add `NEXT_PUBLIC_REQUEST_MEDIA_BASE_URL` to Vercel when CDN URL is known (mirror of API env).

---

## Card-by-card UX spec

### 1. Agent type distribution (2 categories)

**Current:** horizontal progress bars  
**New:** compact **donut chart** OR two **stat pills** side by side

```
┌─────────────────────────────┐
│ Agent type distribution     │
│  ┌──────┐    Agent    23    │
│  │ donut│    Lender    6    │
│  └──────┘    79% / 21%      │
└─────────────────────────────┘
```

- Data: `distributions.agentTypes`
- Colors: `#0F766E` (Agent), `#6366F1` (Lender) — not the same green bar
- If `length <= 3`, never use progress bars

### 2. Profile completeness

**Current:** single progress bar for "Incomplete: 29"  
**New:** **KPI stack** or small **stacked bar** (Complete | Incomplete | Unknown)

```
┌─────────────────────────────┐
│ Profile completeness        │
│  Incomplete          29     │  ← large numeral
│  Complete             0     │
│  Unknown              0     │
└─────────────────────────────┘
```

- Data: `distributions.completeness`
- If only one non-zero bucket, show KPI (number + label), no fake progress track

### 3. Top client specializations

**New:** **pie / donut chart** (Recharts recommended if already in project)

- Data: `distributions.specializations` (top 10)
- Palette: categorical — `['#0F766E','#6366F1','#CA8A04','#EA580C','#2563EB','#64748B']`
- Legend below or right; show count on hover
- Slice > 40% → optional callout label

### 4. Top cities — span 2 columns

**New:** **vertical bar chart**, card uses `grid-column: span 2`

```
┌──────────────────────────────────────────────┐
│ Top cities                                   │
│     ▇                                        │
│     ▇  ▇                                     │
│     ▇  ▇  ▇  ▇  ...                          │
│   Colorado Springs  Pueblo  Monument  ...    │
└──────────────────────────────────────────────┘
```

- Data: `distributions.cities`
- Bar fill: **sequential opacity** by rank (darkest = highest count), same hue `#0F766E`
- Rotate X labels 45° if needed
- Min height ~280px

### 5. Findings by severity

**New:** horizontal bars OR stacked bar with **severity color from API**

- Use `item.color` from `findingsBySeverityDetail` (fallback below)
- Show `findingsCountingNote` as muted caption under title

```ts
const SEVERITY_COLORS: Record<string, string> = {
  CRITICAL: '#B91C1C',
  HIGH: '#EA580C',
  MEDIUM: '#CA8A04',
  LOW: '#2563EB',
  INFO: '#64748B',
};
```

Optional: expandable row per severity → `topRules` list

### 6. Profile avatars in list / detail

- Table or card list: 32–40px circle avatar + initials fallback (`displayName`)
- Detail drawer/page: 64px avatar top-left
- Tooltip when `avatarPath` but no URL: "Avatar on file — CDN base not configured"

---

## Suggested grid layout (CSS)

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
  <AgentTypeCard className="col-span-1" />
  <CompletenessKpiCard className="col-span-1" />
  <SpecializationsPieCard className="col-span-1 md:col-span-2 xl:col-span-2" />
  <TopCitiesBarCard className="col-span-1 md:col-span-2 xl:col-span-2" />
  <FindingsSeverityCard className="col-span-1 md:col-span-2" />
</div>
```

Adjust to match existing admin grid breakpoints.

---

## Implementation checklist

- [ ] Replace generic `DistributionBar` with typed chart components per card
- [ ] Parse `overviewMetrics` safely (`typeof === 'object'`)
- [ ] Add `avatarUrl`, `avatarPath` to profiles query + UI avatar component
- [ ] Env: `NEXT_PUBLIC_REQUEST_MEDIA_BASE_URL` (optional)
- [ ] Use `findingsBySeverityDetail[].color` for severity bars
- [ ] Top cities card spans 2 columns on `md+`
- [ ] Empty states when audit not run or distributions missing
- [ ] Re-run audit after backend deploy to refresh avatar paths

---

## Cursor agent prompt (copy-paste)

```
Refactor the Data Audit Lab dashboard distribution cards per
docs/defined-academy-frontend-cursor-agent-data-audit-dashboard.md
(in boxhub-nest-api repo).

Requirements:
1. Agent types (2 values) → donut or stat pills, NOT progress bars
2. Profile completeness → KPI / stacked counts, NOT a single progress bar
3. Top client specializations → pie/donut chart with categorical colors
4. Top cities → vertical bar chart, grid-column span 2, rank-based opacity
5. Findings by severity → use color from findingsBySeverityDetail[].color
6. Profiles list/detail → show avatarUrl or build from avatarPath + NEXT_PUBLIC_REQUEST_MEDIA_BASE_URL; initials fallback

Keep existing admin layout and GraphQL client. Use Recharts if already installed; otherwise lightweight SVG/canvas.
Do not call RE-Quest public API from the browser — only Nest GraphQL.
```

---

## Test plan

1. Open `/admin/data-audit` with completed audit
2. Agent/Lender shows donut or pills (not green bars)
3. Completeness shows numeric KPIs
4. Specializations pie renders with distinct colors
5. Cities chart is wider (2 cols) with vertical bars
6. Severity section uses red/orange/amber/blue/slate — not all green
7. Profiles table shows avatar or initials
8. After setting media base URL + re-audit, avatar images load
