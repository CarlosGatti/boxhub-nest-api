#!/usr/bin/env python3
"""
Read-only structural analysis of CSP schedule workbook.
Does not emit employee names, badges, or assignment values.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import re
import sys
import zipfile
from collections import defaultdict
from pathlib import Path

try:
    import openpyxl
    from openpyxl.utils import get_column_letter
except ImportError:
    print("Install: pip install openpyxl", file=sys.stderr)
    sys.exit(1)

REF_PATTERN = re.compile(
    r"(?:'?([^']+)'?!)?(\$?[A-Z]{1,3}\$?\d+)(?::(\$?[A-Z]{1,3}\$?\d+))?",
    re.IGNORECASE,
)
SHEET_REF = re.compile(r"'?([^'!]+)'?!", re.IGNORECASE)
BROKEN_MARKERS = ("#REF!", "#NAME?", "#VALUE!", "#DIV/0!", "#NULL!", "#N/A")
XLUDF = re.compile(r"__xludf\.DUMMYFUNCTION", re.IGNORECASE)


def file_sha256(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1024 * 1024), b""):
            h.update(chunk)
    return h.hexdigest()


def zip_safety(path: Path, max_uncompressed_mb: int) -> dict:
    with zipfile.ZipFile(path) as zf:
        total = sum(i.file_size for i in zf.infolist())
        has_vba = any(n.endswith("vbaProject.bin") for n in zf.namelist())
    return {
        "uncompressedBytes": total,
        "exceedsLimit": total > max_uncompressed_mb * 1024 * 1024,
        "hasMacros": has_vba,
    }


def classify_cell(has_formula: bool, value, formula: str | None) -> str:
    if formula:
        if XLUDF.search(formula):
            return "cached_udf"
        return "formula"
    if value is None or value == "":
        return "empty"
    return "input_or_cached"


def extract_refs(formula: str) -> list[str]:
    refs = []
    for m in REF_PATTERN.finditer(formula):
        sheet = m.group(1)
        start = m.group(2)
        end = m.group(3)
        if sheet:
            refs.append(f"{sheet}!{start}" + (f":{end}" if end else ""))
        else:
            refs.append(start + (f":{end}" if end else ""))
    for m in SHEET_REF.finditer(formula):
        refs.append(f"sheet:{m.group(1)}")
    return list(dict.fromkeys(refs))


def analyze_workbook(path: Path, max_cells_per_sheet: int) -> dict:
    wb = openpyxl.load_workbook(path, read_only=True, data_only=False, keep_vba=False)

    sheets_meta = []
    cross_refs: dict[str, set[str]] = defaultdict(set)
    broken: list[dict] = []
    udf_formulas: list[dict] = []
    validations_summary: list[dict] = []
    conditional_summary: list[dict] = []

    for ws in wb.worksheets:
        try:
            dim = ws.calculate_dimension(force=True)
        except TypeError:
            dim = ws.calculate_dimension()
        max_row = getattr(ws, "max_row", None) or 0
        max_col = getattr(ws, "max_column", None) or 0
        if max_row == 0 or max_col == 0:
            max_row = max_row or 80
            max_col = max_col or 36
        header_probe_cols = min(max_col, 40)
        row1_labels = []
        for c in range(1, header_probe_cols + 1):
            v = ws.cell(1, c).value
            if v is not None and str(v).strip():
                row1_labels.append(
                    {"col": get_column_letter(c), "type": type(v).__name__}
                )

        formula_count = 0
        cells_sampled = 0
        col_formula_density: dict[str, int] = defaultdict(int)

        for row in ws.iter_rows(
            min_row=1,
            max_row=min(max_row, 80),
            min_col=1,
            max_col=min(max_col, 36),
            values_only=False,
        ):
            for cell in row:
                if getattr(cell, "column", None) is None:
                    continue
                cells_sampled += 1
                if cells_sampled > max_cells_per_sheet:
                    break
                coord = f"{get_column_letter(cell.column)}{cell.row}"
                formula = cell.value if getattr(cell, "data_type", None) == "f" else None
                if isinstance(cell.value, str) and cell.value.startswith("="):
                    formula = cell.value
                if formula and str(formula).startswith("="):
                    formula_count += 1
                    fstr = str(formula)[1:]
                    col_formula_density[get_column_letter(cell.column)] += 1
                    for ref in extract_refs(fstr):
                        cross_refs[ws.title].add(ref)
                        if "!" in ref or ref.startswith("sheet:"):
                            cross_refs["_external"].add(f"{ws.title} -> {ref}")
                    if XLUDF.search(fstr):
                        udf_formulas.append({"sheet": ws.title, "cell": coord})
                    for marker in BROKEN_MARKERS:
                        if marker in fstr:
                            broken.append(
                                {
                                    "sheet": ws.title,
                                    "cell": coord,
                                    "marker": marker,
                                    "inFormula": True,
                                }
                            )
        # data_validations not available in read_only mode — skipped

        if False and hasattr(ws, "data_validations") and ws.data_validations:
            dv = ws.data_validations.dataValidation
            for rule in dv:
                validations_summary.append(
                    {
                        "sheet": ws.title,
                        "type": getattr(rule, "type", None),
                        "sqref": str(getattr(rule, "sqref", ""))[:120],
                    }
                )

        if hasattr(ws, "conditional_formatting") and ws.conditional_formatting:
            for range_key, rules in ws.conditional_formatting._cf_rules.items():
                conditional_summary.append(
                    {
                        "sheet": ws.title,
                        "range": str(range_key),
                        "ruleCount": len(rules),
                    }
                )

        sheets_meta.append(
            {
                "name": ws.title,
                "dimension": dim,
                "maxRow": max_row,
                "maxColumn": max_col,
                "row1Probe": row1_labels[:15],
                "formulaCellsSampled": formula_count,
                "cellsSampled": cells_sampled,
                "columnFormulaDensity": dict(
                    sorted(col_formula_density.items(), key=lambda x: -x[1])[:12]
                ),
                "hidden": ws.sheet_state != "visible",
            }
        )

    wb.close()

    team_like = [
        s["name"]
        for s in sheets_meta
        if s["name"]
        not in (
            "Combined",
            "Combined Totals",
            "Call-Offs (autofill)",
            "Shortages_Admin",
            "Staff Shortages",
            "OT Sched",
        )
        and not re.match(r"^\d+\.\s", s["name"])
    ]

    return {
        "workbook": {
            "path": str(path),
            "sha256": file_sha256(path),
            "sheetCount": len(sheets_meta),
        },
        "sheets": sheets_meta,
        "sheetNameGroups": {
            "otSchedule": "OT Sched",
            "teamViews": team_like[:20],
            "consolidation": ["Combined", "Combined Totals"],
            "absences": ["Call-Offs (autofill)"],
            "shortages": ["Shortages_Admin", "Staff Shortages"],
            "dailyParamTabs": [
                s["name"] for s in sheets_meta if re.match(r"^\d+\.\s", s["name"])
            ],
        },
        "crossSheetReferences": {
            k: sorted(v)[:200] for k, v in cross_refs.items() if k != "_external"
        },
        "crossSheetEdges": sorted(cross_refs.get("_external", []))[:300],
        "brokenFormulas": broken[:500],
        "brokenFormulaCount": len(broken),
        "xludfFormulaCells": udf_formulas[:100],
        "xludfCount": len(udf_formulas),
        "dataValidations": validations_summary[:100],
        "conditionalFormatting": conditional_summary[:100],
        "columnConvention": {
            "note": "Team sheets: cols A-E metadata (variable); F-AJ candidate day columns 1-31",
            "dayColumnLetters": [get_column_letter(c) for c in range(6, 37)],
        },
    }


def main() -> None:
    parser = argparse.ArgumentParser(description="Analyze CSP schedule workbook structure")
    parser.add_argument(
        "--input",
        type=Path,
        default=Path("reference/schedule.xlsx"),
        help="Path to workbook (read-only)",
    )
    parser.add_argument(
        "--json-out",
        type=Path,
        default=Path("reference/schedule-structure.json"),
    )
    parser.add_argument(
        "--md-out",
        type=Path,
        default=Path("reference/schedule-structure-report.md"),
    )
    parser.add_argument("--max-cells-per-sheet", type=int, default=8000)
    parser.add_argument("--max-uncompressed-mb", type=int, default=50)
    args = parser.parse_args()

    if not args.input.is_file():
        print(f"Missing workbook: {args.input}", file=sys.stderr)
        sys.exit(1)

    safety = zip_safety(args.input, args.max_uncompressed_mb)
    if safety["hasMacros"]:
        print("Refusing workbook with macros", file=sys.stderr)
        sys.exit(2)
    if safety["exceedsLimit"]:
        print("Workbook exceeds uncompressed size limit", file=sys.stderr)
        sys.exit(3)

    report = analyze_workbook(args.input, args.max_cells_per_sheet)
    report["zipSafety"] = safety

    args.json_out.parent.mkdir(parents=True, exist_ok=True)
    args.json_out.write_text(json.dumps(report, indent=2), encoding="utf-8")

    md_lines = [
        "# CSP schedule workbook — structural report (sanitized)",
        "",
        f"- **SHA-256:** `{report['workbook']['sha256']}`",
        f"- **Sheets:** {report['workbook']['sheetCount']}",
        f"- **Broken formula / cache markers:** {report['brokenFormulaCount']}",
        f"- **XLUDF formula cells:** {report['xludfCount']}",
        "",
        "## Sheet inventory",
        "",
    ]
    for s in report["sheets"]:
        md_lines.append(
            f"- **{s['name']}** — dim `{s['dimension']}`, "
            f"formulas sampled: {s['formulaCellsSampled']}, hidden={s['hidden']}"
        )
    md_lines.extend(
        [
            "",
            "## Functional groups (from tab names)",
            "",
            json.dumps(report["sheetNameGroups"], indent=2),
            "",
            "## Broken markers (coordinates only)",
            "",
        ]
    )
    for b in report["brokenFormulas"][:40]:
        md_lines.append(
            f"- `{b['sheet']}!{b['cell']}` — {b['marker']} "
            f"({'formula' if b['inFormula'] else 'cached value'})"
        )
    if report["brokenFormulaCount"] > 40:
        md_lines.append(f"- … and {report['brokenFormulaCount'] - 40} more")

    md_lines.extend(
        [
            "",
            "## Cross-sheet edges (sample)",
            "",
        ]
    )
    for edge in report["crossSheetEdges"][:30]:
        md_lines.append(f"- {edge}")

    args.md_out.write_text("\n".join(md_lines) + "\n", encoding="utf-8")
    print(f"Wrote {args.json_out} and {args.md_out}")


if __name__ == "__main__":
    main()