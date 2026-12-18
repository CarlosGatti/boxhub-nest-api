#!/usr/bin/env python3
"""One-off: export Dec 2026 roster + cell codes from local workbook → TS fixture (local dev seed)."""
from __future__ import annotations

import json
import re
from datetime import date, datetime
from pathlib import Path

import openpyxl

ROOT = Path(__file__).resolve().parents[1]
WORKBOOK = ROOT / "reference" / "schedule.xlsx"
if not WORKBOOK.is_file():
    WORKBOOK = ROOT / "references" / "CSP-12 December 2026.xlsx"
OUT = ROOT / "prisma" / "fixtures" / "csp-december-2026-excel-snapshot.json"

TEAM_SHEETS: list[tuple[str, str, str]] = [
    ("Sups", "sups", "1st"),
    ("1st Sec", "first-sec", "1st"),
    ("2nd Sec", "second-sec", "2nd"),
    ("A Pod", "a-pod", "1st"),
    ("B Pod", "b-pod", "1st"),
    ("C Pod", "c-pod", "2nd"),
    ("3rd", "third", "3rd"),
    ("Escorts", "escorts", "2nd"),
    ("Rec", "rec", "1st"),
    ("Property", "property", "1st"),
]

SKIP_NAME = re.compile(r"^(name|vacant|shift commanders)$", re.I)
EMP_NUMBER = re.compile(r"^\d{4,6}$")
OFF_TOKENS = ("FML", "VACANT")

def fmt_emp(v) -> str | None:
    if v is None:
        return None
    if isinstance(v, float):
        if v != v:
            return None
        return str(int(v))
    s = str(v).strip()
    if not s or s.lower() == "vacant":
        return None
    if s.endswith(".0"):
        s = s[:-2]
    return s

def sheet_banner(ws) -> str | None:
    rows = list(ws.iter_rows(min_row=1, max_row=1, min_col=6, max_col=6, values_only=True))
    if not rows:
        return None
    v = rows[0][0]
    if v and isinstance(v, str) and v.strip():
        return v.strip()
    return None


def is_work_code(code: str) -> bool:
    c = code.strip().upper()
    if not c or c in ("O", "X", "OFF"):
        return False
    for t in OFF_TOKENS:
        if t in c:
            return False
    return True


HEADER_DATE_FORMATS = {"d", "dd", "ddd", "yyyy-mm-dd", "mm-dd-yyyy", "yyyy/mm/dd"}
ISO_DATE = re.compile(r"^(\d{4})-(\d{2})-(\d{2})(?:[ T]\d{2}:\d{2}:\d{2})?")


def fmt_schedule_code(value, number_format: str | None = None) -> str | None:
    """Excel often stores post codes like 8-4 as dates (number format m-d)."""
    if value is None:
        return None
    fmt = (number_format or "").strip().lower()
    if isinstance(value, datetime):
        value = value.date()
    if isinstance(value, date):
        if fmt in HEADER_DATE_FORMATS:
            return None
        return f"{value.month}-{value.day}"
    s = str(value).strip()
    if not s:
        return None
    match = ISO_DATE.match(s)
    if match:
        return f"{int(match.group(2))}-{int(match.group(3))}"
    return s

def main() -> None:
    if not WORKBOOK.is_file():
        raise SystemExit(f"Workbook not found: {WORKBOOK}")
    wb = openpyxl.load_workbook(WORKBOOK, read_only=True, data_only=True)
    employees: dict[str, dict] = {}
    cells: list[dict] = []

    for sheet_name, team_code, default_shift in TEAM_SHEETS:
        if sheet_name not in wb.sheetnames:
            continue
        ws = wb[sheet_name]
        header = list(
            ws.iter_rows(min_row=3, max_row=3, min_col=1, max_col=5, values_only=True)
        )[0]
        has_post_column = bool(
            header[3] and str(header[3]).strip().upper() == "POST"
        )
        banner = sheet_banner(ws)
        for row in ws.iter_rows(min_row=4, max_row=120, min_col=1, max_col=36):
            name = row[0].value if row else None
            emp_raw = row[1].value if len(row) > 1 else None
            pos_raw = row[2].value if len(row) > 2 else None
            col4 = row[3].value if len(row) > 3 else None
            if not name:
                continue
            name_s = str(name).strip()
            if SKIP_NAME.match(name_s):
                continue
            emp = fmt_emp(emp_raw)
            if not emp or not EMP_NUMBER.fullmatch(emp):
                continue
            key = emp
            post_label: str | None = None
            if has_post_column and col4 and isinstance(col4, str):
                post_label = col4.strip()
            elif key not in employees and banner:
                post_label = banner
            if key not in employees:
                employees[key] = {
                    "employeeNumber": emp,
                    "displayName": name_s.replace("  ", " "),
                    "teamCode": team_code,
                    "badgeId": fmt_emp(pos_raw),
                    "positionCode": str(pos_raw).strip() if pos_raw else None,
                    "defaultPostLabel": post_label,
                }
            elif post_label:
                employees[key]["defaultPostLabel"] = post_label
            for col_idx in range(5, 36):
                day = col_idx - 4
                if day < 1 or day > 31 or col_idx >= len(row):
                    continue
                cell = row[col_idx]
                code = fmt_schedule_code(cell.value, cell.number_format)
                if not code or not is_work_code(code):
                    continue
                cells.append(
                    {
                        "employeeNumber": emp,
                        "day": day,
                        "scheduleCode": code,
                        "shiftCode": default_shift,
                        "teamCode": team_code,
                    }
                )

    wb.close()
    payload = {
        "source": WORKBOOK.name,
        "year": 2026,
        "month": 12,
        "employees": list(employees.values()),
        "assignmentCells": cells,
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(payload, indent=2), encoding="utf-8")
    print(
        f"Wrote {OUT} — {len(payload['employees'])} employees, {len(cells)} work cells"
    )

if __name__ == "__main__":
    main()