#!/usr/bin/env ts-node
/**
 * Local read-only XLSX pre-validation wrapper (no runtime Excel dependency in Nest).
 * Defaults to reference/schedule.xlsx; refuses apply/import — report only.
 */
import { execFileSync } from 'child_process';
import { createHash } from 'crypto';
import { existsSync, readFileSync } from 'fs';
import path from 'path';

const input = process.argv[2] ?? 'reference/schedule.xlsx';
const apply = process.argv.includes('--apply');

if (apply) {
  console.error('Apply/import is disabled until institutional approval and mapping sign-off.');
  process.exit(2);
}

const resolved = path.resolve(process.cwd(), input);
if (!existsSync(resolved)) {
  console.error(`Workbook not found: ${resolved}`);
  process.exit(1);
}

const sha256 = createHash('sha256').update(readFileSync(resolved)).digest('hex');
console.log(`Pre-validation (read-only) — sha256=${sha256}`);

const py = path.join(process.cwd(), 'scripts', 'analyze_schedule_xlsx.py');
execFileSync('python3', [py, '--input', resolved], { stdio: 'inherit' });
console.log('See reference/schedule-structure.json and reference/schedule-structure-report.md');