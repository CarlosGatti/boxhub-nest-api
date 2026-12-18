#!/usr/bin/env python3
"""Export Call-Offs (autofill) sheet → JSON fixture (local dev / import design)."""
from __future__ import annotations

import json
import re
from datetime import datetime
from pathlib import Path

import openpyxl

ROOT = Path(__file__).resolve().parents[1]
WORKBOOK = ROOT / "reference" / "schedule.xlsx"
if not WORKBOOK.is_file():
    WORKBOOK = ROOT / "references" / "CSP-12 December 2026.xlsx"
OUT = ROOT / "prisma" / "fixtures" / "csp-call-offs-december-2026-excel-snapshot.json"

SHEET = "Call-Offs (autofill)"
BLOCK_WIDTH = 6
COLS_PER_BLOCK = ("name", "badge", "area", "type", "days_off", "monthly_total")
EMP_NUMBER = re.compile(r"^\d{4,6}$")


def fmt_badge(v) -> str | None:
    if v is None:
        return None
    if isinstance(v, float):
        return str(int(v))
    s = str(v).strip()
    if s.endswith(".0"):
        s = s[:-2]
    return s or None


def parse_day_starts(row: tuple, year: int, month: int) -> list[tuple[int, int, datetime]]:
    """Return (day 1..31, excel col 1-based, date). Uses row-2 dates when present, else 6-col blocks."""
    from calendar import monthrange

    dim = monthrange(year, month)[1]
    dated_cols: dict[int, datetime] = {}
    for col_idx, val in enumerate(row, start=1):
        if isinstance(val, datetime):
            dated_cols[col_idx] = val

    if dated_cols:
        first_col = min(dated_cols)
        inferred = []
        for day in range(1, dim + 1):
            col = first_col + (day - 1) * BLOCK_WIDTH
            dt = dated_cols.get(col) or dated_cols.get(first_col)
            if dt:
                inferred.append((day, col, datetime(year, month, day)))
            else:
                inferred.append((day, col, datetime(year, month, day)))
        return inferred

    return [
        (day, 1 + (day - 1) * BLOCK_WIDTH, datetime(year, month, day))
        for day in range(1, dim + 1)
    ]


def main() -> None:
    if not WORKBOOK.is_file():
        raise SystemExit(f"Workbook not found: {WORKBOOK}")
    wb = openpyxl.load_workbook(WORKBOOK, read_only=True, data_only=True)
    if SHEET not in wb.sheetnames:
        raise SystemExit(f"Sheet missing: {SHEET}")
    ws = wb[SHEET]

    rows = list(
        ws.iter_rows(min_row=1, max_row=200, min_col=1, max_col=220, values_only=True)
    )
    if len(rows) < 4:
        raise SystemExit("Call-Offs sheet too short")

    year = month = None
    for val in rows[1]:
        if isinstance(val, datetime):
            year, month = val.year, val.month
            break
    if year is None:
        year, month = 2026, 12
    day_anchors = parse_day_starts(rows[1], year, month)

    entries: list[dict] = []
    for day_num, start_col, date_val in day_anchors:
        for row in rows[3:]:
            if not row or not any(row):
                continue
            base = start_col - 1
            if base + BLOCK_WIDTH > len(row):
                continue
            block = row[base : base + BLOCK_WIDTH]
            name, badge, area, typ, days_off, monthly_total = (
                block + (None,) * BLOCK_WIDTH
            )[:BLOCK_WIDTH]
            if not name or not str(name).strip():
                continue
            name_s = str(name).strip()
            if name_s.lower() in ("name", "vacant"):
                continue
            badge_s = fmt_badge(badge)
            entries.append(
                {
                    "day": day_num,
                    "calendarDate": date_val.date().isoformat(),
                    "displayName": name_s,
                    "badgeId": badge_s,
                    "employeeNumber": badge_s if badge_s and EMP_NUMBER.fullmatch(badge_s) else None,
                    "areaLabel": str(area).replace("\n", " ").strip() if area else None,
                    "scheduleCode": str(typ).strip() if typ else None,
                    "daysOffPattern": str(days_off).strip() if days_off else None,
                    "monthlyTotal": int(monthly_total)
                    if isinstance(monthly_total, (int, float)) and monthly_total == monthly_total
                    else None,
                }
            )

    wb.close()
    payload = {
        "source": WORKBOOK.name,
        "sheet": SHEET,
        "blockWidthColumns": BLOCK_WIDTH,
        "year": year,
        "month": month,
        "entries": entries,
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(payload, indent=2), encoding="utf-8")
    print(f"Wrote {OUT} — {len(entries)} call-off rows ({len(day_anchors)} day blocks)")


if __name__ == "__main__":
    main()