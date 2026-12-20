import type { Candidate } from './types';

/** Satu pengusungan (suara valid) dengan kolom lengkap sesuai spreadsheet. Diambil dari API aksi "export". */
export interface ExportRow {
  row: number;
  voter: string;
  nik: string;
  voterDept: string;
  candidate: string;
  candidateDept: string;
  relationship: string;
  category: string;
  reason: string;
  statement: string;
  factory: string;
}

type Col = { key: keyof ExportRow; title: string; text?: boolean; cap: number };

// Dua kolom pertama = kandidat (digabung per kandidat). Sisanya = data pemilih sesuai header spreadsheet.
const COLS: Col[] = [
  { key: 'candidate', title: 'Nama Lengkap Kandidat', cap: 34 },
  { key: 'candidateDept', title: 'Departemen Kandidat', cap: 34 },
  { key: 'voter', title: 'Nama Lengkap Pemilih', cap: 34 },
  { key: 'nik', title: 'NIK Pemilih', text: true, cap: 24 },
  { key: 'voterDept', title: 'Departemen Pemilih', cap: 34 },
  { key: 'relationship', title: 'Hubungan dengan Kandidat', cap: 30 },
  { key: 'category', title: 'Kategori Penilaian', cap: 44 },
  { key: 'reason', title: 'Ceritakan contoh nyata kontribusi kandidat', cap: 70 },
  { key: 'statement', title: 'Pernyataan Pemilih', cap: 50 },
  { key: 'factory', title: 'Factory Pemilih', cap: 30 },
];
const MERGED = 2; // jumlah kolom awal yang digabung

const INVALID = /[\\/?*[\]:]/g;

/** Nama sheet Excel: maks 31 karakter, tanpa karakter terlarang, dan unik. */
function sheetName(raw: string, used: Set<string>): string {
  const base = (raw.trim() || 'Tanpa departemen').replace(INVALID, '-').replace(/^'+|'+$/g, '').slice(0, 31) || 'Departemen';
  let name = base;
  let n = 2;
  while (used.has(name.toLowerCase())) {
    const suffix = ` (${n++})`;
    name = base.slice(0, 31 - suffix.length) + suffix;
  }
  used.add(name.toLowerCase());
  return name;
}

/**
 * Satu sheet per departemen kandidat. Tiap baris = satu pengusungan; kolom kandidat di paling kiri.
 * Jika kandidat diusung beberapa orang, nama dan departemen kandidat digabung (merge) dan diratakan tengah.
 * Kandidat diurutkan menurut peringkat; hanya suara yang dihitung (valid) yang disertakan.
 */
export async function buildFactoryWorkbook(candidates: Candidate[], details: ExportRow[] = []) {
  const mod = await import('exceljs');
  const ExcelJS = (mod as unknown as { default?: typeof mod }).default ?? mod;

  const wb = new ExcelJS.Workbook();
  wb.creator = 'Unsung Heroes 2026 - Legal Console';
  wb.created = new Date();

  const byRow = new Map(details.map(d => [d.row, d]));
  const byDept = new Map<string, Candidate[]>();
  candidates.forEach(c => {
    const k = c.dept.trim();
    byDept.set(k, [...(byDept.get(k) ?? []), c]);
  });

  const thin = { style: 'thin' as const, color: { argb: 'FFB8C4BE' } };
  const border = { top: thin, left: thin, bottom: thin, right: thin };
  const used = new Set<string>();

  [...byDept.keys()].sort((a, b) => a.localeCompare(b)).forEach(dept => {
    const ws = wb.addWorksheet(sheetName(dept, used), { views: [{ state: 'frozen', xSplit: MERGED, ySplit: 1 }] });

    const head = ws.addRow(COLS.map(c => c.title));
    head.height = 32;
    head.eachCell(cell => {
      cell.font = { bold: true, color: { argb: 'FF003628' } };
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFE6F1EC' } };
      cell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
      cell.border = border;
    });

    const maxLen = COLS.map(c => c.title.length);
    byDept.get(dept)!.forEach(c => {
      const list: ExportRow[] = c.nominators.map(n => byRow.get(n.row) ?? {
        row: n.row, voter: n.voter, nik: n.nik, voterDept: n.voterDept, candidate: n.candidate,
        candidateDept: n.candidateDept, relationship: n.relationship, category: n.category,
        reason: n.reason, statement: '', factory: n.voterFactory,
      });
      if (list.length === 0) return;

      const start = ws.rowCount + 1;
      const candName = c.name.trim();
      const candDept = dept || 'Tanpa departemen';
      list.forEach((r, i) => {
        ws.addRow(COLS.map((col, idx) => (idx < MERGED ? (i === 0 ? (idx === 0 ? candName : candDept) : '') : r[col.key])));
      });
      const end = start + list.length - 1;

      for (let r = start; r <= end; r++) {
        COLS.forEach((col, idx) => {
          const cell = ws.getCell(r, idx + 1);
          cell.border = border;
          if (col.text) cell.numFmt = '@'; // NIK disimpan sebagai teks agar tidak dipotong Excel
          cell.alignment = idx < MERGED
            ? { vertical: 'middle', horizontal: 'center', wrapText: true }
            : { vertical: 'middle', horizontal: 'left', wrapText: true };
        });
      }
      if (end > start) {
        for (let k = 1; k <= MERGED; k++) ws.mergeCells(start, k, end, k);
      }

      list.forEach(r => COLS.forEach((col, idx) => {
        const text = idx < MERGED ? (idx === 0 ? candName : candDept) : String(r[col.key] ?? '');
        maxLen[idx] = Math.max(maxLen[idx], ...text.split('\n').map(s => s.length));
      }));
    });

    COLS.forEach((col, i) => { ws.getColumn(i + 1).width = Math.min(col.cap, Math.max(14, maxLen[i] + 4)); });
  });

  return wb;
}

export async function downloadFactoryWorkbook(factoryLabel: string, candidates: Candidate[], details: ExportRow[] = []) {
  const wb = await buildFactoryWorkbook(candidates, details);
  const buf = await wb.xlsx.writeBuffer();
  const blob = new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `Unsung-Heroes-${factoryLabel.trim().replace(/\s+/g, '-')}-${new Date().toISOString().slice(0, 10)}.xlsx`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}