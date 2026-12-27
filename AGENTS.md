# AGENTS.md — boxhub-nest-api

## Stack

- **NestJS 9** — HTTP + GraphQL (`/graphql`, `autoSchemaFile`)
- **Prisma 5** + **PostgreSQL**
- **Auth** — JWT (`JwtAuthGuard`), multi-app via `UserAppAccess` + `@RequireApp('APP_CODE')`

## Where to look

| Area | Path |
|------|------|
| App bootstrap | `src/main.ts`, `src/app/app.module.ts` |
| Auth / apps | `src/core/auth/`, `prisma/seed.apps.ts` |
| Unit-scoped product example | `src/apps/homeops/` |
| Org-scoped REST example | `src/apps/defined-org-site/` |
| **CSP Schedule (new)** | `src/apps/csp-schedule/`, `docs/scheduling.md` |
| **CSP Operations — Porters** | `src/apps/csp-operations/porters/`, `docs/csp-operations-porters-frontend-integration.md` |
| **CSP Operations (housing / de-escalation)** | `src/apps/csp-operations/`, `docs/csp-operations-frontend-cursor-agent.md`, `docs/csp-operations-frontend-integration.md` |

- **Node:** `.nvmrc` = 22; antes do push: `yarn ci` (espelha test + build do Actions).
- **Deploy VPS:** `.github/ROTINA_DEPLOY.md`; SSH exemplo `examples/ssh-config.example`.

## Conventions

- GraphQL mutations/queries guarded with `JwtAuthGuard` + `AppPermissionGuard`.
- New apps: add to `prisma/seed.apps.ts` (or dedicated seed), grant `UserAppAccess`.
- Migrations: `prisma/migrations/`, run `npm run prisma:migrate` locally only.

## CSP Schedule

See **`docs/scheduling.md`** for reconnaissance map, GraphQL operations, seeds, tests, and deployment notes (PT).