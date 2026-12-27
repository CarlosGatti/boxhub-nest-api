# Cursor Agent — CSP Schedule Frontend (UX + local POC)

Use this document in the **frontend repository** (recommended: **Next.js 14+ App Router**, TypeScript, Tailwind — same stack as other Defined/Carlos Gatti apps). Goal: prove the **Excel scheduling logic** in a modern UI **before** pushing to GitHub, with **two distinct experiences**:

1. **Employee** — calm, read-only, “my shifts” (published schedule only).
2. **Scheduler / Admin** — full monthly grid, daily roster, coverage, draft → edit → publish.

**UI copy in English.** This guide is in Portuguese + technical English for agents.

Backend lives in **`boxhub-nest-api`** only. Do not duplicate auth or DB in the frontend.

---

## Local URLs (fixed ports)

| Service | URL |
|---------|-----|
| **API** (GraphQL) | `http://localhost:3000/graphql` |
| **API** (health) | `http://localhost:3000` |
| **Frontend — login** | **`http://localhost:3002/login`** |
| **Frontend — app** | `http://localhost:3002` |

Copy env template: [`examples/csp-schedule-frontend.env.example`](../examples/csp-schedule-frontend.env.example) → `csp-schedule-web/.env.local`.

**API `.env`** (email verify / reset redirects when `app=CSP_SCHEDULE`):

```env
PORT=3000
API_URL=http://localhost:3000
CSP_SCHEDULE_FRONTEND_URL=http://localhost:3002
```

---

## Read first (in `boxhub-nest-api/docs/`)

| File | Purpose |
|------|---------|
| **This file** | UX, env, GraphQL, roles, Excel mapping, local run |
| [`csp-operations-frontend-cursor-agent.md`](./csp-operations-frontend-cursor-agent.md) | Housing, de-escalation, TV display UX |
| [`csp-operations-frontend-integration.md`](./csp-operations-frontend-integration.md) | Operations GraphQL contract |
| [`scheduling.md`](./scheduling.md) | API deploy, domain, seeds, limitations |
| [`defined-auth-contract-for-frontend.md`](./defined-auth-contract-for-frontend.md) | Login / JWT contract |
| [`reference/schedule-structure-report.md`](../reference/schedule-structure-report.md) | Excel tabs (sanitized, no PII) |

---

## POC principles (preserve Excel logic)

The December 2026 workbook has **51 sheets**. The UI must mirror **functions**, not pixel-perfect Excel layout:

| Excel concept | Frontend surface | API |
|---------------|------------------|-----|
| OT Sched `A1` month anchor | Month picker + “schedule month” header | `year` / `month` on queries |
| Team tabs (Sups, 1st Sec, …, Pods) | **Team filter** on monthly + daily views | `teamId` on `cspScheduleMonth` / `cspDailyRoster` |
| Cols F–AJ ≈ days 1–31 | **Monthly grid** (people × days) | `cspScheduleMonth` |
| Daily sheets `1.` … `31.` | **Daily roster** (3 shifts) | `cspDailyRoster` |
| Call-Offs (autofill) | **Call-offs** tab (days 1–31 lists) + mark absence on draft | `cspCallOffsTracker`, `cspRecordAbsence`, `cspAssignReplacement` |
| Shortages_Admin / Staff Shortages | **Coverage** (required / filled / pending) | `cspCoverage` |
| Combined / Combined Totals | **Validation** (POC: coverage + compare revisions) | `cspCoverage`, `cspCompareRevisions` |
| Next month generation | **Preview** before create (no auto-publish) | `cspPreviewNextMonth`, `cspCreateDraft` |

**Do not** claim parity with Excel formulas (`FILTER`, `__xludf`, `#REF!`) until institutional import is approved. Treat unknown codes as **“Needs review”** in UI when `needsReview` is true on coverage cells.

**Identifiers:** always show **`employeeNumber`** (preserve leading zeros) + `displayName`; never schedule by name alone.

---

## Local run (full stack)

### 1. API (`boxhub-nest-api`)

```bash
cd boxhub-nest-api
npm install
# Postgres: role gatti + DB boxhub (see scheduling.md if P1010)
npm run prisma:deploy
npm run seed:apps
npm run seed:csp-schedule
npm run start:dev   # http://localhost:3000
```

Optional dev user with all apps:

```bash
npm run seed:dev-user
```

### 2. Frontend (new app, e.g. `csp-schedule-web`)

```bash
npx create-next-app@latest csp-schedule-web --ts --tailwind --app --eslint
cd csp-schedule-web
```

`.env.local` (see `examples/csp-schedule-frontend.env.example`):

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
NEXT_PUBLIC_GRAPHQL_URL=http://localhost:3000/graphql
NEXT_PUBLIC_SITE_URL=http://localhost:3002
NEXT_PUBLIC_CSP_UNIT_CODE=csp-demo
PORT=3002
```

`package.json`:

```json
"scripts": {
  "dev": "next dev -p 3002",
  "start": "next start -p 3002"
}
```

Start frontend:

```bash
npm run dev
# Login: http://localhost:3002/login
```

**App routes (Next.js App Router):**

| Path | Who |
|------|-----|
| `/login` | Everyone (entry) |
| `/my-schedule` | `EMPLOYEE` |
| `/schedule` | Scheduler — monthly grid |
| `/schedule/day/[yyyy-mm-dd]` | Scheduler — daily roster |
| `/coverage` | Scheduler — shortages |

After login, redirect: `cspUnitContext` → `/my-schedule` or `/schedule`.

CORS: in dev the API accepts browser calls from `http://localhost:3002` (`origin: true` when `NODE_ENV !== production`). Keep API on **3000** and frontend on **3002** — do not swap.

Use **`http://localhost:3000/graphql`** (not `127.0.0.1`) in `NEXT_PUBLIC_GRAPHQL_URL` so host matches typical dev setup.

If every GraphQL request fails with “Provisional headers” and **0 B transferred**, check the API terminal: GraphQL schema errors prevent the server from listening on `/graphql` (restart `yarn start:dev` after `npm run build` succeeds).

### 3. Demo logins (seed)

| Persona | Email | Password | API role |
|---------|--------|----------|----------|
| Scheduler | `csp.scheduler@example.com` | `CspDemo2026!` | `SCHEDULER` |
| Employee | `csp.employee@example.com` | `CspDemo2026!` | `EMPLOYEE` (linked to **EMP# 24024** — Sgt. Garcia, Z., 1st Sec) |

JWT must include app **`CSP_SCHEDULE`** (seed grants it). After login, call **`cspUnitContext`** to route UI.

### 4. Pre-push checklist (monorepo or two repos)

- [ ] `.env.local` / `.env` **not** committed (use `.env.example` only).
- [ ] No `reference/schedule.xlsx` or real workbook in frontend repo.
- [ ] README with API URL + seed users.
- [ ] Employee cannot open admin routes (guard client + server).
- [ ] Screenshots or short Loom optional for POC review.

---

## Auth

GraphQL `login` (see auth contract). Store `accessToken` (httpOnly cookie or memory + secure storage for POC).

```graphql
mutation Login($user: LoginUserInput!) {
  login(user: $user) {
    accessToken
    user {
      id
      email
      apps
    }
  }
}
```

Headers on all CSP queries:

```http
POST /graphql
Content-Type: application/json
Authorization: Bearer <accessToken>
```

Optional (consistent with other apps):

```http
X-App-Code: CSP_SCHEDULE
```

After login, verify `user.apps` contains `CSP_SCHEDULE`. Then:

```graphql
query CspUnitContext($unitCode: String!) {
  cspUnitContext(unitCode: $unitCode) {
    unitCode
    unitName
    timezone
    role
    employeeId
    canEditSchedule
    canViewDraft
  }
}
```

**Routing:**

- `role === EMPLOYEE` → `/my-schedule` only (hide admin nav).
- `canEditSchedule` → `/schedule` (monthly, roster, coverage, publish).
- `role === VIEWER` → read-only admin views (no mutations).

---

## GraphQL operations (contract summary)

Unit code for POC: **`csp-demo`** (`NEXT_PUBLIC_CSP_UNIT_CODE`).

### Employee — My Schedule

```graphql
query MySchedule($input: CspUnitScopeInput!, $from: DateTime!, $to: DateTime!) {
  cspMySchedule(input: $input, from: $from, to: $to) {
    revision { version status publishedAt }
    assignments {
      id
      operationalDate
      startsAt
      endsAt
      shiftTemplateId
      postId
      scheduleCode
      absent
    }
  }
}
```

Variables example: `from` = start of week, `to` = end of month; use unit timezone for labels (`America/Denver` from `cspUnitContext`).

### Admin — Monthly grid

```graphql
query ScheduleMonth($input: CspScheduleMonthQueryInput!) {
  cspScheduleMonth(input: $input) {
    year
    month
    revision { id version status lockVersion }
    rows {
      employee { id employeeNumber displayName badgeId teamId }
      days { day assignments { id scheduleCode absent shiftTemplateId postId } }
    }
  }
}
```

Input: `{ unitCode, year, month, teamId?, shiftTemplateId?, search? }`.

### Admin — Call-offs (Excel **Call-Offs (autofill)**) — **sim, gerenciável pela API**

Call-offs são **`CspScheduleAbsence`** ligados a um **`assignment`** (turno na revisão). O backend expõe leitura + criação em **rascunho**; não há mutation de editar/remover ausência ainda.

| Ação | Operação GraphQL | Quem |
|------|------------------|------|
| Listar mês (aba Call-Offs) | `cspCallOffsTracker` | Scheduler+ (draft); Employee só **publicado** |
| Marcar call-off / leave | `cspRecordAbsence` | `UNIT_ADMIN` / `SCHEDULER`, **só revisão DRAFT** |
| Desfazer call-off | `cspRemoveAbsence` | Idem (também remove cover assignment, se houver) |
| Cobrir turno | `cspAssignReplacement` | Idem (cria assignment do cover + `CspScheduleReplacement`) |
| Tornar visível ao employee | `cspPublishSchedule` | Publica o draft (arquiva revisão publicada anterior) |

**Import Excel (ops):** script `seed:csp-call-offs:apply` grava ausências na revisão **publicada** — fora do GraphQL. O frontend **lê** esses dados via `cspCallOffsTracker` sem draft aberto.

#### Qual revisão usar?

`resolveRevision` (mesma regra para grade e tracker):

1. Se `input.revisionId` vier na query → usa essa revisão.
2. Senão, se existir **DRAFT** → scheduler vê o draft (employee não).
3. Senão → **published**.

Guarde sempre `revision.id` + `revision.lockVersion` retornados pelo tracker ou `cspScheduleMonth` antes de mutações.

```graphql
query CallOffsTracker($input: CspScheduleMonthQueryInput!) {
  cspCallOffsTracker(input: $input) {
    year
    month
    revision { id version status lockVersion }
    days {
      day
      entries {
        absenceId
        assignmentId
        employeeId
        employeeNumber
        displayName
        badgeId
        areaLabel
        scheduleCode
        daysOffPattern
        monthlyTotal
        absenceType
        note
        covered
        coverEmployeeId
      }
    }
  }
}
```

Input: `{ unitCode, year, month, revisionId?, teamId?, shiftTemplateId?, search? }`.

**Colunas vs Excel**

| Excel | API |
|-------|-----|
| Name / Badge | `displayName`, `badgeId`, `employeeNumber` |
| Area | `areaLabel` (post do assignment ou `team.label`) |
| Type | `scheduleCode` do assignment + `absenceType` (`CALL_OFF`, `LEAVE`, `OTHER`) |
| Days Off | `daysOffPattern` parseado de `note` (`d/o:SM`) |
| Monthly Total | `monthlyTotal` = contagem na **mesma revisão** (não é fórmula Excel) |

**Convenção de `note` ao criar** (espelha import):

```text
d/o:SM area:1st SEC
```

Só `d/o:…` é obrigatório para a coluna D/O; `area:…` é opcional (area na UI costuma vir do post/time).

#### Fluxo UI — adicionar call-off (scheduler)

1. **Carregar contexto:** `cspUnitContext` → `canEditSchedule`.
2. **Revisão editável:** se `revision.status === PUBLISHED` e `canEditSchedule`, CTA **“Edit schedule (draft)”** → `cspCreateDraft` (opcional `parentRevisionId`; default = **copia a revisão publicada** — assignments, call-offs importados e coberturas).
3. **Achar `assignmentId`:** na célula do dia em `cspScheduleMonth` (mesmo `revisionId` do draft) ou `cspDailyRoster` (`absent: false`); exige turno naquele dia.
4. **Registrar ausência:**

```graphql
mutation RecordAbsence($input: CspRecordAbsenceInput!) {
  cspRecordAbsence(input: $input) {
    id
    absenceType
    note
  }
}
```

Exemplo de variáveis:

```json
{
  "input": {
    "unitCode": "csp-demo",
    "revisionId": "<draft-revision-id>",
    "assignmentId": "<assignment-uuid>",
    "absenceType": "CALL_OFF",
    "note": "d/o:SM",
    "expectedLockVersion": 3
  }
}
```

`absenceType: LEAVE` para FML / licença. Após sucesso, **incrementar** `lockVersion` local (+1 retornado na prática via nova leitura).

5. **Opcional — cobertura:**

```graphql
mutation AssignReplacement($input: CspAssignReplacementInput!) {
  cspAssignReplacement(input: $input) { id coverEmployeeId coverAssignmentId }
}
```

`coverEmployeeId` = `CspScheduleEmployee.id` (não EMP#). API valida overlap no cover. `covered: true` no tracker quando existe replacement.

6. **Atualizar UI:** `refetch` `cspCallOffsTracker`, `cspCoverage`, `cspDailyRoster`.
7. **Publicar:** `cspPublishSchedule` quando cobertura ok (`UNRESOLVED_COVERAGE` bloqueia).

#### Fluxo UI — só visualizar (produção com import)

- Sem draft: query tracker **sem** `revisionId` → dados importados na publicada.
- **Desabilitar** “Add call-off” se `revision.status !== DRAFT` ou `!canEditSchedule`.
- Employee: mesma query com papel `EMPLOYEE` → sempre publicada; lista **sem** dados de draft.

#### Erros que o frontend deve tratar

| Resposta | UX |
|----------|-----|
| `LOCK_VERSION_MISMATCH` | Toast + recarregar mês/tracker |
| `Only draft revisions can be edited` | Pedir criar/abrir draft |
| `Cover employee has overlapping shift` | Escolher outro cover |
| `UNRESOLVED_COVERAGE` no publish | Abrir painel Coverage |

#### Limitações atuais do backend (não inventar no UI)

- **Sem** `cspUpdateAbsence` (para corrigir tipo/nota: remove e grava de novo no draft).
- `cspRemoveAbsence` desfaz call-off **só em DRAFT** (também remove cover assignment, se houver).
- Uma ausência por assignment é a regra de negócio esperada; a API não tem `@@unique` — evite duplo submit.
- Não recalcular autofill Excel (`SUMPRODUCT`, etc.) no browser.

**Telefonema “não venho hoje” (scheduler):** `cspCreateDraft` → tracker/roster no **draft** (cópia da publicada) → `cspRecordAbsence` no `assignmentId` do dia → opcional `cspAssignReplacement` → `cspPublishSchedule`.

#### Layout sugerido (Call-offs tab)

- Scroll horizontal **31 colunas** (dias); cada célula = lista de `entries`.
- **Sticky** header (dias) + legenda de `absenceType`.
- Destaque **hoje** / fim de semana.
- **Mobile:** lista agrupada por dia (`days[].entries`).
- Rota: `(admin)/call-offs/page.tsx` ou aba ao lado de Monthly Schedule.

### Admin — Daily roster

```graphql
query DailyRoster($input: CspDailyRosterInput!) {
  cspDailyRoster(input: $input) {
    operationalDate
    revision { id version lockVersion }
    shifts {
      shiftCode
      shiftTemplateId
      shortageCount
      assignments { id employeeId scheduleCode absent postId }
    }
  }
}
```

URL pattern: `/schedule/day/2026-12-05?team=…` — preserve month + filters in query string.

### Admin — Coverage

```graphql
query Coverage($input: CspScheduleMonthQueryInput!) {
  cspCoverage(input: $input) {
    revision { id }
    cells {
      operationalDateKey
      shiftTemplateId
      postId
      required
      filled
      pending
      surplus
      needsReview
      assignmentIds
    }
  }
}
```

Click a **pending** number → drawer listing `assignmentIds` / underlying rows.

### Draft workflow

```graphql
mutation CreateDraft($input: CspCreateDraftInput!) {
  cspCreateDraft(input: $input) {
    revisionId
    version
    lockVersion
  }
}

mutation BatchEdit($input: CspBatchEditInput!) {
  cspBatchEdit(input: $input) {
    lockVersion
    updatedCount
    conflicts
  }
}

mutation Publish($input: CspPublishInput!) {
  cspPublishSchedule(input: $input) {
    publishedRevisionId
    version
  }
}
```

**Client state:**

- Keep `revisionId` + `lockVersion` on every edit.
- On `LOCK_VERSION_MISMATCH` → toast + reload month.
- **Undo stack** local until Save → `cspBatchEdit`.
- Publish blocked when API returns `UNRESOLVED_COVERAGE` — show coverage panel.

### Absence + replacement

Ver secção **Admin — Call-offs** acima (mutations completas, `expectedLockVersion`, tipos `CspAbsenceType`).

### Next month preview

```graphql
query PreviewNext($input: CspPreviewNextMonthInput!) {
  cspPreviewNextMonth(input: $input) {
    year
    month
    dayCount
    pendingPatternGaps
    preview
  }
}
```

Show modal **before** `cspCreateDraft`; do not auto-publish.

---

## UX: Employee experience (“Viewer”)

**Tone:** simple, trustworthy, minimal chrome.

| Screen | Behavior |
|--------|----------|
| **Login** | Email/password; optional POC buttons “Sign in as employee / scheduler”. |
| **My Schedule** | List or card view: date, local time range, shift name, post/area, code; badge “Updated” if `publishedAt` recent. |
| **Empty** | “No published shifts in this period.” |
| **Errors** | No draft leakage — if API 403, stay on my schedule. |

No monthly grid, no export all, no coverage admin.

**Accessibility:** visible focus, labels not color-only; status uses text (“Absent”, “Call-off covered”).

---

## UX: Scheduler experience (“Admin”)

**Tone:** dense but clear — familiar to Excel power users.

| Area | Features |
|------|----------|
| **Nav** | Monthly Schedule · **Call-offs** · Daily Roster · Coverage · (Settings later) |
| **Toolbar** | Month prev/next, **Today**, team filter, shift filter, search by name/number |
| **Monthly** | Grid edit: keyboard cell entry, range select preview, save batch |
| **Daily** | Three columns (1st / 2nd / 3rd); shortages badge; print stylesheet `@media print` |
| **Coverage** | Heatmap or table; `needsReview` → amber “Needs review” |
| **Publish** | Confirm dialog + reason; show revision version |
| **Draft badge** | When `revision.status === DRAFT`, prominent “Draft — not visible to employees” |

**Mobile:** prefer **Daily roster** list; defer full grid editing.

---

## Suggested frontend structure

```
app/
  (auth)/login/page.tsx
  (employee)/my-schedule/page.tsx
  (admin)/schedule/page.tsx          # monthly
  (admin)/call-offs/page.tsx         # cspCallOffsTracker
  (admin)/schedule/day/[date]/page.tsx
  (admin)/coverage/page.tsx
lib/
  graphql-client.ts
  csp/
    queries.ts
    mutations.ts
    use-unit-context.ts
components/
  csp/
    MonthGrid.tsx
    DayRoster.tsx
    CoverageTable.tsx
    CallOffsMonthBoard.tsx
    EmployeeShiftList.tsx
```

Use **one domain hook** that loads `cspScheduleMonth` / `cspDailyRoster` / `cspMySchedule` from the same normalized assignment shape.

---

## Timezone

Display all times in **`cspUnitContext.timezone`** (default `America/Denver`). API returns `startsAt` / `endsAt` as UTC instants — format with `Intl` or `date-fns-tz` / `dayjs` plugin.

---

## Error handling

| Code / message | UI |
|----------------|-----|
| `Forbidden` / no unit membership | “You don’t have access to this unit.” |
| `LOCK_VERSION_MISMATCH` | Reload + merge message |
| `UNRESOLVED_COVERAGE` | Link to Coverage with pending cells |
| `Draft already exists` | Offer open existing draft |
| GraphQL network | Retry + offline banner |

---

## What not to build in POC v1

- Excel upload UI (API: `npm run csp:prevalidate-xlsx` only on backend).
- Config screens for rotations / coverage rules (data via seed; settings = v2).
- Multi-unit picker (hardcode `csp-demo`).
- Self-registration.

---

## Cursor Agent task prompt (paste in frontend repo)

```
Implement CSP Schedule POC per boxhub-nest-api/docs/csp-schedule-frontend-cursor-agent.md.

Stack: Next.js App Router, TypeScript, Tailwind. GraphQL to NEXT_PUBLIC_GRAPHQL_URL.

Deliver:
1. Login + cspUnitContext role routing (employee vs scheduler).
2. Employee: My Schedule (cspMySchedule).
3. Admin: Monthly grid (`cspScheduleMonth`), Call-offs tab (`cspCallOffsTracker`), Daily roster (`cspDailyRoster`), Coverage (`cspCoverage`).
4. Admin: create draft, batch edit with lockVersion, publish; absence + replacement flows.
5. .env.example, README: API `:3000`, frontend `:3002`, login `/login`.
6. English UI strings; preserve employeeNumber leading zeros.

Do not commit secrets or Excel files. Match Excel mental model (teams, 31 days, 3 shifts, call-offs, shortages) without claiming formula parity.
```

---

## API change note

Query **`cspUnitContext`** was added for frontend routing (`canEditSchedule`, `canViewDraft`, `role`). Pull latest `boxhub-nest-api` before integrating.

---

## Related backend commands

```bash
npm run seed:csp-schedule
npm run csp:analyze-xlsx
npm test -- --testPathPattern=csp-
```

When the POC is stable, open **API PR** and **frontend PR** separately; link this doc in both READMEs.