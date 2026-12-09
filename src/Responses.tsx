import { useEffect, useMemo, useRef, useState } from 'react';
import type { DashboardData, Row } from './types';
import { Badge, FactoryButtons, Select, Tags, btn, uniq } from './ui';
import { Empty, I, Ico, PageHero, Person, SearchBox, Segmented, StatCard } from './shared';

type By = 'candidate' | 'voter';
const PAGE = 50;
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

export default function Responses({ data }: { data: DashboardData }) {
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('SEMUA');
  const [by, setBy] = useState<By>('candidate');
  const [dept, setDept] = useState('');
  const [factory, setFactory] = useState('ZINUS DREAM INDONESIA');
  const [selectedRow, setSelectedRow] = useState<number | null>(null);
  const [limit, setLimit] = useState(PAGE);
  const factoryName = factory.replace(/ INDONESIA$/, '');

  const pick = (r: Row) =>
    by === 'candidate' ? [r.candidateDept.trim(), r.candidateFactory.trim()] : [r.voterDept.trim(), r.voterFactory.trim()];

  useEffect(() => { setLimit(PAGE); }, [q, status, by, dept, factory]);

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
  const shown = rows.slice(0, limit);

  const selected = rows.find(r => r.row === selectedRow) ?? null;
  const selectedIndex = selected ? rows.indexOf(selected) : -1;
  const go = (d: number) => { const n = rows[selectedIndex + d]; if (n) setSelectedRow(n.row); };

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
      <div className="mb-3 flex flex-col gap-2.5 lg:flex-row lg:items-center">
        <SearchBox value={q} onChange={setQ} placeholder="Cari nama atau alasan" className="w-full lg:flex-1" />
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

      <div className="mb-3 flex items-center justify-between gap-3 text-sm text-muted">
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
          <div className="hidden min-w-0 overflow-x-auto rounded-2xl border border-line bg-white shadow-sm md:block">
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
                    <td className="px-3 py-3">
                      <button type="button" onClick={e => { e.stopPropagation(); setSelectedRow(r.row); }}
                        aria-label={`Lihat detail respons baris ${r.row}`}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-forest/20 bg-white px-3 py-1.5 text-xs font-semibold text-forest transition-colors hover:bg-forest hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/30">
                        Detail <Ico d={I.chevron} className="size-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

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
        </>
      )}

      {selected && (
        <ResponseDialog r={selected} index={selectedIndex} total={rows.length}
          onClose={() => setSelectedRow(null)} onGo={go} />
      )}
    </section>
  );
}

function ResponseDialog({ r, index, total, onClose, onGo }: {
  r: Row; index: number; total: number; onClose: () => void; onGo: (d: number) => void;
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
      className="m-auto max-h-[92vh] w-[calc(100%-1.5rem)] max-w-3xl overflow-hidden rounded-3xl border-0 bg-white p-0 text-ink shadow-2xl backdrop:bg-deep/70 backdrop:backdrop-blur-sm">
      <div className="flex max-h-[92vh] flex-col">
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
        </div>

        <footer className="flex items-center justify-between gap-3 border-t border-line bg-paper px-5 py-3 sm:px-6">
          <button type="button" className={navBtn} disabled={index <= 0} onClick={() => onGo(-1)}><Ico d={I.left} className="size-4" /> Sebelumnya</button>
          <span className="text-xs text-muted">{index >= 0 ? `${index + 1} dari ${total}` : ''}</span>
          <button type="button" className={navBtn} disabled={index < 0 || index >= total - 1} onClick={() => onGo(1)}>Berikutnya <Ico d={I.chevron} className="size-4" /></button>
        </footer>
      </div>
    </dialog>
  );
}