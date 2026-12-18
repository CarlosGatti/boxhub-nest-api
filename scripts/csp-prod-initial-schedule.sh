#!/usr/bin/env bash
# One-time (or rare) full December 2026 schedule load on VPS — wipes that month for the unit.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

if [[ "${CSP_SEED_ALLOW_DESTRUCTIVE:-}" != "1" ]]; then
  echo "This resets published revisions, assignments, and absences for December 2026."
  echo "Backup the database first, then:"
  echo "  CSP_SEED_ALLOW_DESTRUCTIVE=1 npm run seed:csp-prod:schedule"
  exit 1
fi

export CSP_UNIT_CODE="${CSP_UNIT_CODE:-csp-demo}"
SCHEDULE_FIXTURE="${CSP_SCHEDULE_SNAPSHOT:-$ROOT/prisma/fixtures/csp-december-2026-excel-snapshot.json}"

if [[ ! -f "$SCHEDULE_FIXTURE" ]]; then
  echo "Missing schedule fixture: $SCHEDULE_FIXTURE"
  echo "On your laptop:"
  echo "  npm run seed:csp-schedule:export"
  echo "  scp prisma/fixtures/csp-december-2026-excel-snapshot.json root@VPS:$ROOT/prisma/fixtures/"
  exit 1
fi

export CSP_SCHEDULE_SNAPSHOT="$SCHEDULE_FIXTURE"
export CSP_SEED_ALLOW_DESTRUCTIVE=1

echo "Seeding CSP schedule (unit=$CSP_UNIT_CODE, destructive month reset)"
exec yarn seed:csp-schedule