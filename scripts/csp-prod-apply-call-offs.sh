#!/usr/bin/env bash
# Idempotent Call-Offs import on the VPS (fixture copied from local export).
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

export CSP_UNIT_CODE="${CSP_UNIT_CODE:-csp-demo}"
FIXTURE="${CSP_CALL_OFFS_FIXTURE:-$ROOT/prisma/fixtures/csp-call-offs-december-2026-excel-snapshot.json}"

if [[ ! -f "$FIXTURE" ]]; then
  echo "Missing Call-Offs fixture: $FIXTURE"
  echo "On your laptop:"
  echo "  npm run seed:csp-call-offs:export"
  echo "  scp prisma/fixtures/csp-call-offs-december-2026-excel-snapshot.json root@VPS:$ROOT/prisma/fixtures/"
  exit 1
fi

export CSP_CALL_OFFS_FIXTURE="$FIXTURE"
echo "Applying call-offs (unit=$CSP_UNIT_CODE, fixture=$FIXTURE)"
exec yarn seed:csp-call-offs:apply