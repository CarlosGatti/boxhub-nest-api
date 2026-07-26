# Data Audit Lab

Internal, removable DEFINED-admin module for read-only analysis of configured public RE-Quest API endpoints.

## Environment

```bash
REQUEST_PUBLIC_API_URL=https://re-quest.com/api/v1
REQUEST_PUBLIC_MEDIA_BASE_URL=   # optional CDN for avatar paths
REQUEST_PUBLIC_API_TIMEOUT_MS=15000
REQUEST_PUBLIC_API_PAGE_SIZE=50
REQUEST_PUBLIC_API_DELAY_MS=750
REQUEST_PUBLIC_API_MAX_PAGES=200
REQUEST_PUBLIC_API_MAX_PROFILES=5000
```

## Migration

```bash
npx prisma migrate deploy
# migration: 20260726180000_add_data_audit_lab
npx prisma generate
```

## Access

Requires JWT + `DEFINED` app permission (same as other Academy admin APIs).

Conceptual future permissions:

- `data-audit.read` — dashboards / records
- `data-audit.run` — start audits
- `data-audit.review` — finding / schema policy updates

## Run first audit

1. Ensure env vars are set on the Nest API.
2. Sign in to Academy admin with DEFINED access.
3. Open `/admin/data-audit`.
4. Click **Run New Audit**.

Frontend never calls RE-Quest directly; the Nest API performs read-only GETs.
