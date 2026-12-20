import { useEffect, useMemo, useRef, useState } from 'react';
<<<<<<< HEAD
import { msg } from './api';
import type { DashboardData, Decision, Row } from './types';
import { Badge, FactoryButtons, Select, Tags, btn, uniq } from './ui';
import { Empty, I, Ico, PageHero, Person, SearchBox, Segmented, StatCard, UndoToast, type ToastData } from './shared';

type By = 'candidate' | 'voter';
const PAGE_SIZE = 10; // jumlah respons per halaman
=======
import type { DashboardData, Row } from './types';
import { Badge, FactoryButtons, Select, Tags, btn, uniq } from './ui';
import { Empty, I, Ico, PageHero, Person, SearchBox, Segmented, StatCard } from './shared';

type By = 'candidate' | 'voter';
const PAGE = 50;
>>>>>>> b8cf776d943520019cc21632ea524f8b7b5203be
const sub = (dept: string, factory: string) => `${dept}${factory ? ` · ${factory}` : ''}`;

/* Unduh CSV: sel yang diawali = + - @ diberi tanda ' agar tidak dibaca sebagai rumus di Excel. */
const csvCell = (v: string) => `"${(/^[=+\-@\t\r]/.test(v) ? `'${v}` : v).replace(/"/g, '""')}"`;
function downloadCsv(rows: Row[]) {
  const head = ['Baris', 'Waktu', 'Pemilih', 'NIK', 'Departemen Pemilih', 'Factory Pemilih', 'Kandidat', 'Departemen Kandidat',
    'Factory Kandidat', 'Hubungan', 'Kategori', 'Alasan', 'Status', 'Catatan Sistem', 'Keputusan Legal', 'Catatan Legal', 'Direview Oleh', 'Waktu Review'];
  const body = rows.map(r => [String(r.row), r.time, r.voter, r.nik, r.voterDept, r.voterFactory, r.candidate, r.candidateDept,
    r.candidateFactory, r.relationship, r.category, r.reason, r.status, r.note, r.decision, r.reviewNote, r.reviewedBy, r.reviewedAt]);
  const csv = '\ufeff' + [head, ...body].map(l => l.map(csvCell).join(',')).join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  a.download = `respons-unsung-heroes-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(a.href);
}

<<<<<<< HEAD
export default function Responses({ data, onReview }: {
  data: DashboardData;
  onReview?: (row: number, decision: Decision, note: string) => Promise<void>;
}) {
=======
export default function Responses({ data }: { data: DashboardData }) {
>>>>>>> b8cf776d943520019cc21632ea524f8b7b5203be
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('SEMUA');
  const [by, setBy] = useState<By>('candidate');
  const [dept, setDept] = useState('');
  const [factory, setFactory] = useState('ZINUS DREAM INDONESIA');
  const [selectedRow, setSelectedRow] = useState<number | null>(null);
<<<<<<< HEAD
  const [page, setPage] = useState(1);
  const [toast, setToast] = useState<ToastData | null>(null);
  const [restoring, setRestoring] = useState<number | null>(null);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 7000);
    return () => clearTimeout(t);
  }, [toast]);

  // Kembalikan suara yang ditolak Legal: keputusan dihapus, status kembali ke semula.
  const canRestore = (r: Row) => !!onReview && r.decision === 'DITOLAK';
  async function restore(r: Row) {
    if (!onReview) return;
    setRestoring(r.row);
    try {
      await onReview(r.row, 'RESET', '');
      setToast({ row: r.row, undo: false, ok: true, text: `Suara dikembalikan: ${r.voter} → ${r.candidate}` });
    } catch (e) {
      setToast({ row: r.row, undo: false, text: `Gagal mengembalikan: ${msg(e)}` });
    } finally {
      setRestoring(null);
    }
  }
=======
  const [limit, setLimit] = useState(PAGE);
>>>>>>> b8cf776d943520019cc21632ea524f8b7b5203be
  const factoryName = factory.replace(/ INDONESIA$/, '');

  const pick = (r: Row) =>
    by === 'candidate' ? [r.candidateDept.trim(), r.candidateFactory.trim()] : [r.voterDept.trim(), r.voterFactory.trim()];

<<<<<<< HEAD
  useEffect(() => { setPage(1); }, [q, status, by, dept, factory]);
=======
  useEffect(() => { setLimit(PAGE); }, [q, status, by, dept, factory]);
>>>>>>> b8cf776d943520019cc21632ea524f8b7b5203be

  const inFactory = useMemo(() => data.rows.filter(r => pick(r)[1] === factory), [data.rows, by, factory]);
  const depts = useMemo(() => uniq(inFactory.map(r => pick(r)[0])), [inFactory, by]);
  const base = useMemo(() => {
    const s = q.trim().toLowerCase();
    return inFactory.filter(r => (!dept || pick(r)[0] === dept) &&
      (!s || `${r.voter} ${r.candidate} ${r.reason}`.toLowerCase().includes(s)));
  }, [inFactory, dept, q, by]);
  const counts = useMemo(() => {
    const m: Record<string, number> = {};
    base.forEach(r => { m[r.status] = (m[r.status] ?? 0) + 1; });
    return m;
  }, [base]);
  const rows = useMemo(() => status === 'SEMUA' ? base : base.filter(r => r.status === status), [base, status]);
  const statuses = ['SEMUA', ...Object.keys(data.counts)];

  const valid = inFactory.filter(r => r.status === 'VALID').length;
  const pending = inFactory.filter(r => r.status === 'PERLU REVIEW' && !r.decision).length;
  const filtersOn = q.trim() !== '' || dept !== '' || status !== 'SEMUA';
<<<<<<< HEAD
  const pageCount = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const current = Math.min(page, pageCount); // tetap valid saat jumlah baris berkurang (mis. setelah kembalikan suara)
  const shown = rows.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
  const goPage = (p: number) => {
    setPage(p);
    document.getElementById('responses-list')?.scrollIntoView({ block: 'start', behavior: 'smooth' });
  };

  const selected = rows.find(r => r.row === selectedRow) ?? null;
  const selectedIndex = selected ? rows.indexOf(selected) : -1;
  const go = (d: number) => {
    const n = rows[selectedIndex + d];
    if (n) { setSelectedRow(n.row); setPage(Math.floor((selectedIndex + d) / PAGE_SIZE) + 1); } // halaman ikut berpindah
  };
=======
  const shown = rows.slice(0, limit);

  const selected = rows.find(r => r.row === selectedRow) ?? null;
  const selectedIndex = selected ? rows.indexOf(selected) : -1;
  const go = (d: number) => { const n = rows[selectedIndex + d]; if (n) setSelectedRow(n.row); };
>>>>>>> b8cf776d943520019cc21632ea524f8b7b5203be

  return (
    <section className="min-w-0">
      <div className="mb-5">
        <FactoryButtons value={factory} onChange={f => { setFactory(f); setDept(''); setSelectedRow(null); }} />
      </div>

      <PageHero eyebrow={`Unsung Heroes 2026 · ${factoryName}`} title="Semua Respons"
        text="Seluruh respons form beserta status validasinya. Gunakan filter untuk menyaring, lalu klik baris untuk melihat detail.">
        <StatCard icon={I.doc} value={inFactory.length} label="Total respons" />
        <StatCard icon={I.check} value={valid} label="Suara valid" />
        <StatCard icon={I.clock} value={pending} label="Menunggu review" accent />
        <StatCard icon={I.x} value={inFactory.length - valid - pending} label="Tidak dihitung" />
      </PageHero>

      {/* FILTER */}
<<<<<<< HEAD
      <div className="mb-3 grid gap-2.5 sm:grid-cols-2 lg:flex lg:items-center">
        <SearchBox value={q} onChange={setQ} placeholder="Cari nama atau alasan" className="w-full sm:col-span-2 lg:flex-1" />
=======
      <div className="mb-3 flex flex-col gap-2.5 lg:flex-row lg:items-center">
        <SearchBox value={q} onChange={setQ} placeholder="Cari nama atau alasan" className="w-full lg:flex-1" />
>>>>>>> b8cf776d943520019cc21632ea524f8b7b5203be
        <Segmented<By> label="Filter berdasarkan" value={by} onChange={v => { setBy(v); setDept(''); }}
          options={[{ value: 'candidate', label: 'Data kandidat' }, { value: 'voter', label: 'Data pemilih' }]} />
        <div className="w-full lg:w-56"><Select label="Departemen" value={dept} onChange={setDept} options={depts} /></div>
        <button type="button" className={`${btn} inline-flex items-center justify-center gap-2`} disabled={rows.length === 0}
          onClick={() => downloadCsv(rows)}>
          <Ico d={I.download} className="size-4" /> Unduh CSV
        </button>
      </div>

      <div className="mb-3 flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter status">
        {statuses.map(st => {
          const n = st === 'SEMUA' ? base.length : counts[st] ?? 0;
          const on = status === st;
          return (
            <button key={st} type="button" aria-pressed={on} onClick={() => setStatus(st)}
              className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${on ? 'border-forest bg-forest text-white' : 'border-line bg-white text-muted hover:border-forest hover:text-forest'}`}>
              {st === 'SEMUA' ? 'Semua' : st}
              <span className={`rounded-full px-1.5 py-0.5 text-[11px] tabular-nums ${on ? 'bg-white/20' : 'bg-mint text-forest'}`}>{n}</span>
            </button>
          );
        })}
      </div>

<<<<<<< HEAD
      <div id="responses-list" className="mb-3 flex scroll-mt-20 items-center justify-between gap-3 text-sm text-muted">
=======
      <div className="mb-3 flex items-center justify-between gap-3 text-sm text-muted">
>>>>>>> b8cf776d943520019cc21632ea524f8b7b5203be
        <span>{rows.length} dari {inFactory.length} respons di {factoryName}</span>
        {filtersOn && (
          <button type="button" onClick={() => { setQ(''); setDept(''); setStatus('SEMUA'); }}
            className="cursor-pointer font-semibold text-forest underline-offset-2 hover:underline">Reset filter</button>
        )}
      </div>

      {rows.length === 0 ? (
        <Empty>{inFactory.length === 0 ? `Belum ada respons untuk ${factoryName}.` : 'Tidak ada respons yang cocok dengan filter.'}</Empty>
      ) : (
        <>
          {/* TABEL (desktop) */}
<<<<<<< HEAD
          <div className="hidden min-w-0 overflow-x-auto rounded-2xl border border-line bg-white shadow-sm xl:block">
=======
          <div className="hidden min-w-0 overflow-x-auto rounded-2xl border border-line bg-white shadow-sm md:block">
>>>>>>> b8cf776d943520019cc21632ea524f8b7b5203be
            <table className="w-full min-w-[900px] border-collapse text-sm">
              <thead>
                <tr className="bg-deep text-left text-white">
                  {['Baris', 'Waktu', 'Pemilih', 'Kandidat', 'Alasan', 'Status', 'Catatan', ''].map(h =>
                    <th key={h || 'aksi'} className="whitespace-nowrap px-3 py-3 font-semibold">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {shown.map(r => (
                  <tr key={r.row} onClick={() => setSelectedRow(r.row)}
                    className="cursor-pointer border-t border-line align-top transition-colors hover:bg-mint/40">
                    <td className="px-3 py-3 font-semibold tabular-nums text-forest">{r.row}</td>
                    <td className="whitespace-nowrap px-3 py-3">{r.time}</td>
                    <td className="break-words px-3 py-3"><b>{r.voter}</b><small className="block text-xs text-muted">{sub(r.voterDept, r.voterFactory)} · {r.nik}</small></td>
                    <td className="break-words px-3 py-3"><b>{r.candidate}</b><small className="block text-xs text-muted">{sub(r.candidateDept, r.candidateFactory)}</small></td>
                    <td className="px-3 py-3"><p className="line-clamp-2 max-w-64 break-words" title={r.reason}>{r.reason}</p></td>
                    <td className="px-3 py-3"><Badge status={r.status} /></td>
                    <td className="px-3 py-3"><p className="line-clamp-2 max-w-56 break-words text-muted" title={r.note}>{r.note}</p></td>
<<<<<<< HEAD
                    <td className="whitespace-nowrap px-3 py-3">
=======
                    <td className="px-3 py-3">
>>>>>>> b8cf776d943520019cc21632ea524f8b7b5203be
                      <button type="button" onClick={e => { e.stopPropagation(); setSelectedRow(r.row); }}
                        aria-label={`Lihat detail respons baris ${r.row}`}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-forest/20 bg-white px-3 py-1.5 text-xs font-semibold text-forest transition-colors hover:bg-forest hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/30">
                        Detail <Ico d={I.chevron} className="size-3.5" />
                      </button>
<<<<<<< HEAD
                      {canRestore(r) && <span className="ml-1.5 inline-block"><RestoreButton stop busy={restoring === r.row} onClick={() => restore(r)} /></span>}
=======
>>>>>>> b8cf776d943520019cc21632ea524f8b7b5203be
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

<<<<<<< HEAD
          {/* KARTU (HP dan tablet) */}
          <div className="grid gap-3 sm:grid-cols-2 xl:hidden">
            {shown.map(r => (
              <div key={r.row} className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition hover:border-forest/40">
                <button type="button" onClick={() => setSelectedRow(r.row)} className="block w-full cursor-pointer p-4 text-left">
                  <span className="flex items-center justify-between gap-2 text-xs text-muted">
                    <span>#{r.row} · {r.time}</span><Badge status={r.status} />
                  </span>
                  <span className="mt-2 block break-words text-sm"><b>{r.voter}</b> <span className="text-muted">mengusung</span> <b>{r.candidate}</b></span>
                  <span className="mt-1 block text-xs text-muted">{sub(r.candidateDept, r.candidateFactory)}</span>
                  <span className="mt-2 line-clamp-2 block break-words text-sm text-muted">{r.reason}</span>
                </button>
                {canRestore(r) && (
                  <div className="border-t border-line bg-emerald-50/50 px-4 py-2.5">
                    <RestoreButton busy={restoring === r.row} onClick={() => restore(r)} />
                  </div>
                )}
              </div>
            ))}
          </div>

          <Pagination page={current} pageCount={pageCount} total={rows.length} pageSize={PAGE_SIZE} onPage={goPage} />
=======
          {/* KARTU (mobile) */}
          <div className="grid gap-3 md:hidden">
            {shown.map(r => (
              <button key={r.row} type="button" onClick={() => setSelectedRow(r.row)}
                className="w-full cursor-pointer rounded-2xl border border-line bg-white p-4 text-left shadow-sm transition hover:border-forest/40">
                <span className="flex items-center justify-between gap-2 text-xs text-muted">
                  <span>#{r.row} · {r.time}</span><Badge status={r.status} />
                </span>
                <span className="mt-2 block break-words text-sm"><b>{r.voter}</b> <span className="text-muted">mengusung</span> <b>{r.candidate}</b></span>
                <span className="mt-1 block text-xs text-muted">{sub(r.candidateDept, r.candidateFactory)}</span>
                <span className="mt-2 line-clamp-2 block break-words text-sm text-muted">{r.reason}</span>
              </button>
            ))}
          </div>

          {rows.length > shown.length && (
            <div className="mt-4 text-center">
              <button type="button" className={btn} onClick={() => setLimit(l => l + PAGE)}>
                Tampilkan {Math.min(PAGE, rows.length - shown.length)} lagi (sisa {rows.length - shown.length})
              </button>
            </div>
          )}
>>>>>>> b8cf776d943520019cc21632ea524f8b7b5203be
        </>
      )}

      {selected && (
        <ResponseDialog r={selected} index={selectedIndex} total={rows.length}
<<<<<<< HEAD
          onClose={() => setSelectedRow(null)} onGo={go}
          onRestore={canRestore(selected) ? () => restore(selected) : undefined}
          restoring={restoring === selected.row} toast={toast} onCloseToast={() => setToast(null)} />
      )}
      {!selected && <UndoToast toast={toast} onUndo={() => {}} onClose={() => setToast(null)} />}
=======
          onClose={() => setSelectedRow(null)} onGo={go} />
      )}
>>>>>>> b8cf776d943520019cc21632ea524f8b7b5203be
    </section>
  );
}

<<<<<<< HEAD
function ResponseDialog({ r, index, total, onClose, onGo, onRestore, restoring, toast, onCloseToast }: {
  r: Row; index: number; total: number; onClose: () => void; onGo: (d: number) => void;
  onRestore?: () => void; restoring: boolean; toast: ToastData | null; onCloseToast: () => void;
=======
function ResponseDialog({ r, index, total, onClose, onGo }: {
  r: Row; index: number; total: number; onClose: () => void; onGo: (d: number) => void;
>>>>>>> b8cf776d943520019cc21632ea524f8b7b5203be
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const body = useRef<HTMLDivElement>(null);
  useEffect(() => { const d = ref.current; if (d && !d.open) d.showModal(); }, []);
  useEffect(() => { body.current?.scrollTo({ top: 0 }); }, [r.row]);
  const navBtn = 'inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-line bg-white px-3.5 py-2 text-sm font-semibold text-forest transition hover:border-forest disabled:cursor-default disabled:opacity-40 disabled:hover:border-line';
  const hasDecision = r.decision || r.reviewNote || r.reviewedBy || r.reviewedAt;

  return (
    <dialog ref={ref} aria-labelledby="response-detail-title" onClose={onClose}
      onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
      onKeyDown={e => { if (e.key === 'ArrowLeft') onGo(-1); if (e.key === 'ArrowRight') onGo(1); }}
<<<<<<< HEAD
      className="m-auto max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-3xl overflow-hidden rounded-3xl border-0 bg-white p-0 text-ink shadow-2xl backdrop:bg-deep/70 backdrop:backdrop-blur-sm max-sm:h-dvh max-sm:max-h-none max-sm:w-full max-sm:max-w-none max-sm:rounded-none">
      <div className="flex max-h-[92dvh] flex-col max-sm:h-dvh max-sm:max-h-none">
=======
      className="m-auto max-h-[92vh] w-[calc(100%-1.5rem)] max-w-3xl overflow-hidden rounded-3xl border-0 bg-white p-0 text-ink shadow-2xl backdrop:bg-deep/70 backdrop:backdrop-blur-sm">
      <div className="flex max-h-[92vh] flex-col">
>>>>>>> b8cf776d943520019cc21632ea524f8b7b5203be
        <header className="flex items-start justify-between gap-4 border-b border-line bg-paper px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">Semua Respons · {r.time}</p>
            <h3 id="response-detail-title" className="mt-1 flex flex-wrap items-center gap-3 font-display text-xl font-extrabold">
              Respons #{r.row} <Badge status={r.status} />
            </h3>
          </div>
          <button type="button" autoFocus onClick={() => ref.current?.close()} aria-label="Tutup detail"
            className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-xl border border-line bg-white text-muted transition hover:text-ink">
            <Ico d={I.close} className="size-4" />
          </button>
        </header>

        <div ref={body} className="grid min-h-0 flex-1 gap-5 overflow-y-auto px-5 py-5 sm:px-6">
          <div className="grid gap-3 md:grid-cols-2">
            <div className="rounded-2xl border border-line bg-paper p-4">
              <Person label="Pemilih" name={r.voter} sub={sub(r.voterDept, r.voterFactory)} />
              <p className="mt-2 text-xs text-muted">NIK {r.nik || '—'}</p>
            </div>
            <div className="rounded-2xl border border-line bg-paper p-4">
              <Person label="Kandidat" name={r.candidate} sub={sub(r.candidateDept, r.candidateFactory)} />
            </div>
          </div>

          <Tags r={r} />

          <section>
            <h4 className="mb-2 text-sm font-bold">Alasan nominasi</h4>
            <p className="whitespace-pre-wrap break-words rounded-xl border-l-4 border-mint bg-paper px-4 py-3 leading-relaxed">{r.reason || '—'}</p>
          </section>

          <section>
            <h4 className="mb-2 text-sm font-bold">Catatan sistem</h4>
            <p className="whitespace-pre-wrap break-words rounded-xl border border-amber-100 bg-amber-50 px-4 py-3 text-sm text-amber-900">{r.note || '—'}</p>
          </section>

          {hasDecision && (
            <section className="rounded-2xl border border-line p-4">
              <h4 className="mb-3 text-sm font-bold">Keputusan Legal</h4>
              <dl className="grid gap-3 text-sm sm:grid-cols-3">
                <div><dt className="text-xs text-muted">Keputusan</dt><dd className="mt-0.5 font-semibold">{r.decision || '—'}</dd></div>
                <div><dt className="text-xs text-muted">Diputuskan oleh</dt><dd className="mt-0.5 font-semibold">{r.reviewedBy || '—'}</dd></div>
                <div><dt className="text-xs text-muted">Waktu</dt><dd className="mt-0.5 font-semibold">{r.reviewedAt || '—'}</dd></div>
                <div className="sm:col-span-3"><dt className="text-xs text-muted">Catatan Legal</dt><dd className="mt-0.5 whitespace-pre-wrap break-words">{r.reviewNote || '—'}</dd></div>
              </dl>
            </section>
          )}
<<<<<<< HEAD

          {onRestore && (
            <section className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4">
              <h4 className="text-sm font-bold text-emerald-900">Kembalikan suara ini</h4>
              <p className="mt-1 text-sm leading-relaxed text-emerald-900/80">
                Penolakan dibatalkan dan keputusan dihapus dari spreadsheet. Suara kembali ke status semula
                (VALID atau PERLU REVIEW) dan dihitung lagi di peringkat jika valid.
              </p>
              <button type="button" onClick={onRestore} disabled={restoring}
                className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-default disabled:opacity-60">
                <Ico d={I.undo} className="size-4" /> {restoring ? 'Memproses…' : 'Kembalikan suara'}
              </button>
            </section>
          )}
=======
>>>>>>> b8cf776d943520019cc21632ea524f8b7b5203be
        </div>

        <footer className="flex items-center justify-between gap-3 border-t border-line bg-paper px-5 py-3 sm:px-6">
          <button type="button" className={navBtn} disabled={index <= 0} onClick={() => onGo(-1)}><Ico d={I.left} className="size-4" /> Sebelumnya</button>
          <span className="text-xs text-muted">{index >= 0 ? `${index + 1} dari ${total}` : ''}</span>
          <button type="button" className={navBtn} disabled={index < 0 || index >= total - 1} onClick={() => onGo(1)}>Berikutnya <Ico d={I.chevron} className="size-4" /></button>
        </footer>
<<<<<<< HEAD
        <UndoToast toast={toast} onUndo={() => {}} onClose={onCloseToast} />
      </div>
    </dialog>
  );
}

function RestoreButton({ busy, onClick, stop = false }: { busy: boolean; onClick: () => void; stop?: boolean }) {
  return (
    <button type="button" disabled={busy} onClick={e => { if (stop) e.stopPropagation(); onClick(); }}
      className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-100 disabled:cursor-default disabled:opacity-50">
      <Ico d={I.undo} className="size-3.5" /> {busy ? 'Memproses…' : 'Kembalikan'}
    </button>
  );
}

function Pagination({ page, pageCount, total, pageSize, onPage }: {
  page: number; pageCount: number; total: number; pageSize: number; onPage: (p: number) => void;
}) {
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const to = Math.min(total, page * pageSize);
  const nums: (number | 'gap')[] = [];
  for (let p = 1; p <= pageCount; p++) {
    if (p === 1 || p === pageCount || Math.abs(p - page) <= 1) nums.push(p);
    else if (nums[nums.length - 1] !== 'gap') nums.push('gap');
  }
  const arrow = 'inline-flex h-10 cursor-pointer items-center justify-center gap-1 rounded-xl border border-line bg-white px-3 text-sm font-semibold text-forest transition hover:border-forest disabled:cursor-default disabled:opacity-40 disabled:hover:border-line';

  return (
    <nav aria-label="Halaman respons" className="mt-4 flex flex-col items-center justify-between gap-3 sm:flex-row">
      <p className="text-sm text-muted">
        Menampilkan <b className="text-ink">{from}&ndash;{to}</b> dari <b className="text-ink">{total}</b> respons
      </p>
      {pageCount > 1 && (
        <div className="flex items-center gap-1.5">
          <button type="button" className={arrow} disabled={page <= 1} onClick={() => onPage(page - 1)} aria-label="Halaman sebelumnya">
            <Ico d={I.left} className="size-4" /> <span className="hidden sm:inline">Sebelumnya</span>
          </button>
          {/* HP: ringkas. Tablet dan desktop: nomor halaman */}
          <span className="min-w-28 px-2 text-center text-sm text-muted sm:hidden">Hal. <b className="text-ink">{page}</b> dari {pageCount}</span>
          <div className="hidden items-center gap-1.5 sm:flex">
            {nums.map((n, i) => n === 'gap'
              ? <span key={`g${i}`} className="px-1 text-muted" aria-hidden="true">&hellip;</span>
              : (
                <button key={n} type="button" onClick={() => onPage(n)} aria-label={`Halaman ${n}`} aria-current={n === page ? 'page' : undefined}
                  className={`h-10 min-w-10 cursor-pointer rounded-xl border px-3 text-sm font-semibold tabular-nums transition ${n === page ? 'border-forest bg-forest text-white' : 'border-line bg-white text-muted hover:border-forest hover:text-forest'}`}>
                  {n}
                </button>
              ))}
          </div>
          <button type="button" className={arrow} disabled={page >= pageCount} onClick={() => onPage(page + 1)} aria-label="Halaman berikutnya">
            <span className="hidden sm:inline">Berikutnya</span> <Ico d={I.chevron} className="size-4" />
          </button>
        </div>
      )}
    </nav>
  );
=======
      </div>
    </dialog>
  );
>>>>>>> b8cf776d943520019cc21632ea524f8b7b5203be
}