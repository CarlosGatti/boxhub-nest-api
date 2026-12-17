#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
VENV_PY="$ROOT/.venv-xlsx/bin/python"
if [[ -x "$VENV_PY" ]]; then
  exec "$VENV_PY" "$ROOT/scripts/export-csp-december-seed-fixture.py"
fi
exec python3 "$ROOT/scripts/export-csp-december-seed-fixture.py"