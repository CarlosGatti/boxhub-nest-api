# CSP Schedule — API (implantação e reconhecimento)

Documentação em **português** para implantação local. Interface GraphQL em **inglês** (nomes de operações e campos).

## Escopo desta entrega

- **Somente API** NestJS + GraphQL + Prisma (frontend em fase posterior).
- Unidade isolada `csp-demo` — **não** vinculada a tenant Defined/comercial.
- Seed **dezembro/2026** a partir do workbook local (`npm run seed:csp-schedule:export` → JSON; `npm run seed:csp-schedule`). Usa **nomes reais** do Excel só no ambiente local (JSON está no `.gitignore`).
- **Postos na seed:** coluna `POST` (supervisores) ou faixa da aba (`1ST SHIFT SECURITY`, `A-Pod 1st Shift`, etc.) — **não** os postos diários (`Master Control`, `A-Pod Control`) das abas `1.`–`31.`; esses aparecem no roster diário do Excel, não na grade mensal por equipe.

## Reconhecimento do repositório

| Decisão | Escolha |
|---------|---------|
| Stack | NestJS, GraphQL, Prisma, PostgreSQL (confirmado) |
| Auth | JWT existente + app `CSP_SCHEDULE` em `UserAppAccess` |
| Escopo | `CspScheduleUnit` + `CspScheduleUnitMember` (papel + vínculo opcional `employeeId`) |
| Auditoria | `CspScheduleAuditEvent` (sem PII em mensagens de log) |
| Fuso padrão | `America/Denver` por unidade (`CspScheduleUnit.timezone`) |
| Paginação | Não exigida na vertical slice; mês inteiro em uma consulta |
| Erros | `ForbiddenException`, `ConflictException` (`LOCK_VERSION_MISMATCH`), `BadRequestException` (`UNRESOLVED_COVERAGE`) |

Fluxo de referência seguido: mesmo padrão de **HomeOps** (escopo por household) e **Defined** (guard de app).

## Mapa do Excel (dezembro 2026)

Original preservado em `references/CSP-12 December 2026.xlsx`. Cópia de análise: `reference/schedule.xlsx` (não versionar em repositório público).

Análise estrutural (sem nomes nem alocações):

```bash
# Python 3 + openpyxl (venv local opcional)
npm run csp:analyze-xlsx
# ou
npm run csp:prevalidate-xlsx -- reference/schedule.xlsx
```

Saídas: `reference/schedule-structure.json`, `reference/schedule-structure-report.md`.

Grupos de abas mapeados no JSON: OT Sched, visões de equipe, Combined / Totals, Call-Offs, Shortages, abas diárias `1.`–`31.`.

**Dúvidas abertas (não bloqueiam o protótipo):** significado exato dos códigos de célula, feriados, regras de doubles, contagem OT, autoridade de publicação, células `#REF!` em Call-Offs — registrar na reconciliação humana antes de import real.

## Domínio (resumo)

- `CspScheduleMonth` — único por unidade + ano/mês.
- `CspScheduleRevision` — versão, `DRAFT` | `PUBLISHED` | `ARCHIVED`, `lockVersion` para concorrência.
- Funcionários: `employeeNumber` (string, zeros à esquerda), `badgeId`, `displayName` (sintético na seed).
- `CspScheduleAssignment` — data operacional + `startsAt`/`endsAt` UTC.
- Ausência / substituição: `CspScheduleAbsence`, `CspScheduleReplacement` (preserva vínculo com alocação original). **Call-off tracker:** `cspCallOffsTracker` — não recalcula fórmulas do Excel; `monthlyTotal` = contagem na revisão. Nota opcional `d/o:SM` no campo `note` da ausência → coluna “Days Off”.
- **`cspCreateDraft`** clona assignments + absences + replacements da revisão publicada (ou `parentRevisionId`) para permitir `cspRecordAbsence` sobre o mês importado antes de publicar.
- **Migrar Call-Offs do Excel (local):**
  1. `npm run seed:csp-schedule:export` + `npm run seed:csp-schedule` (grade publicada)
  2. `npm run seed:csp-call-offs:export` → `prisma/fixtures/csp-call-offs-december-2026-excel-snapshot.json`
  3. `npm run seed:csp-call-offs:apply` → cria `CspScheduleAbsence` na revisão **publicada** (emp pelo EMP#/badge; exige alocação no dia)
  4. Conferir: query GraphQL `cspCallOffsTracker`

### Produção (VPS)

O deploy automático **não** roda seeds CSP. Fixtures com nomes reais ficam só na máquina local (`gitignore`); copie via `scp` para `prisma/fixtures/`.

**Carga inicial (grade dez/2026 + call-offs):**

```bash
# Laptop
npm run seed:csp-schedule:export && npm run seed:csp-call-offs:export
scp prisma/fixtures/csp-december-2026-excel-snapshot.json \
    prisma/fixtures/csp-call-offs-december-2026-excel-snapshot.json \
    root@VPS:/home/boxhub/boxhub-api/prisma/fixtures/

# VPS (backup antes)
cd /home/boxhub/boxhub-api && source ~/.nvm/nvm.sh && nvm use 22
export CSP_SCHEDULER_EMAIL="seu@email.com" CSP_SEED_PASSWORD="senha-forte" CSP_LINK_EMPLOYEE_NUMBER=24024
CSP_SEED_ALLOW_DESTRUCTIVE=1 npm run seed:csp-prod:schedule
npm run seed:csp-prod:call-offs
```

**Só call-offs** (grade já publicada): export + `scp` do JSON de call-offs → `npm run seed:csp-prod:call-offs` (idempotente).

| Variável | Uso |
|----------|-----|
| `CSP_UNIT_CODE` | Unidade (default `csp-demo`) |
| `CSP_SCHEDULE_SNAPSHOT` | Caminho do JSON da grade |
| `CSP_CALL_OFFS_FIXTURE` | Caminho do JSON de call-offs |
| `CSP_SEED_ALLOW_DESTRUCTIVE=1` | Obrigatório para `seed:csp-prod:schedule` com `NODE_ENV=production` |
| `CSP_SCHEDULER_EMAIL` / `CSP_SEED_PASSWORD` | Usuários demo CSP no seed da grade |
- Cobertura: regras `CspCoverageRule`; cálculo em `computeCoverageCells` (pendência = max(0, exigido − coberto)).

## GraphQL (inglês)

App header: usuário com acesso `CSP_SCHEDULE` (login GraphQL existente).

| Operação | Descrição |
|----------|-----------|
| `cspMySchedule` | Próximos turnos publicados (funcionário) |
| `cspScheduleMonth` | Grade mensal (não-EMPLOYEE) |
| `cspCallOffsTracker` | Call-offs por dia (espelha aba **Call-Offs**; lê `CspScheduleAbsence` na revisão) |
| `cspDailyRoster` | Três turnos no dia |
| `cspCoverage` | Previsto / preenchido / pendente |
| `cspPreviewNextMonth` | Prévia por rotação |
| `cspCreateDraft` | Novo rascunho |
| `cspBatchEdit` | Edição em lote + `expectedLockVersion` |
| `cspPublishSchedule` | Publicar (bloqueia se cobertura pendente) |
| `cspRecordAbsence` / `cspAssignReplacement` | Ausência e cobertura |
| `cspCompareRevisions` | Diff resumido entre revisões |
| `cspUnitContext` | Papel na unidade + flags de UI (roteamento employee vs admin) |

**Frontend (UX + Call-offs):** ver [`csp-schedule-frontend-cursor-agent.md`](./csp-schedule-frontend-cursor-agent.md) — leitura `cspCallOffsTracker`; escrita `cspRecordAbsence` / `cspAssignReplacement` em **draft** apenas.

## Implantação local

```bash
npm install
npm run prisma:migrate    # aplica 20260814150000_add_csp_schedule
npm run prisma:generate
npm run seed:apps
npm run seed:csp-schedule:export   # reference/schedule.xlsx → fixture JSON
npm run seed:csp-schedule
npm run build
npm test -- --testPathPattern=csp-
npm run start:dev
```

Playground: `http://localhost:3000/graphql`

**Frontend POC (separate app):** `http://localhost:3002/login` → see [`csp-schedule-frontend-cursor-agent.md`](./csp-schedule-frontend-cursor-agent.md). API `.env`: `CSP_SCHEDULE_FRONTEND_URL=http://localhost:3002`.

### Usuários demo (seed)

| Papel | Email padrão | Senha padrão |
|-------|----------------|--------------|
| Scheduler | `csp.scheduler@example.com` | `CspDemo2026!` |
| Employee | `csp.employee@example.com` | `CspDemo2026!` |

Env opcionais: `CSP_SCHEDULER_EMAIL`, `CSP_EMPLOYEE_EMAIL`, `CSP_SEED_PASSWORD`.

`seed:dev-user` também recebe todos os apps após `seed:apps` (incluindo `CSP_SCHEDULE` quando o app existir).

### Exemplo de login + consulta

```graphql
mutation {
  login(email: "csp.scheduler@example.com", password: "CspDemo2026!") {
    accessToken
  }
}
```

Header: `Authorization: Bearer <token>`

```graphql
query {
  cspScheduleMonth(input: { unitCode: "csp-demo", year: 2026, month: 12 }) {
    revision { version status }
    rows { employee { employeeNumber displayName } days { day assignments { id } } }
  }
}
```

## Testes executados

- `csp-rotation.util.spec.ts` — virada dez/2026 → jan/2027, fevereiro 28/29.
- `csp-coverage.util.spec.ts` — ausência → pendência; substituição fecha pendência.
- `csp-overlap.util.spec.ts` — intervalos adjacentes.

Integração E2E GraphQL: não adicionada (infra `test/jest-e2e.json` ausente); validar via seed + playground local.

## Limitações

- **Sem equivalência** ao Excel até import autorizado e mapeamento aprovado.
- Import XLSX: apenas **pré-validação** (`csp:prevalidate-xlsx`); `--apply` recusado.
- UI mensal/diária/coverage: **API pronta**; frontend Next.js fora deste PR.
- Workbook real só em fixture local/gitignored; repositório público não contém PII.

## Arquivos principais

- `prisma/schema.prisma` — modelos `Csp*`
- `prisma/migrations/20260814150000_add_csp_schedule/`
- `src/apps/csp-schedule/`
- `prisma/seed.csp-schedule.ts`
- `scripts/analyze_schedule_xlsx.py`

## Demonstração vs integração verificada

| Item | Status |
|------|--------|
| Domínio + migração + seed local | Demonstração local |
| Reconciliação com Excel dez/2026 | Pendente aprovação institucional |
| Frontend CSP Schedule | Não iniciado neste repositório |