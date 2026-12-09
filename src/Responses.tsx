import { useEffect, useMemo, useRef, useState } from 'react';
import type { DashboardData } from './types';
import { Badge, FactoryButtons, Select, field, uniq } from './ui';

const clamp = 'line-clamp-2 max-w-64 break-words';
type Row = DashboardData['rows'][number];
type By = 'candidate' | 'voter';

export default function Responses({ data }: { data: DashboardData }) {
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('SEMUA');
  const [by, setBy] = useState<By>('candidate');
  const [dept, setDept] = useState('');
  const [factory, setFactory] = useState('ZINUS DREAM INDONESIA');
  const [selected, setSelected] = useState<Row | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const statuses = ['SEMUA', ...Object.keys(data.counts)];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selected && !dialog.open) dialog.showModal();
    else if (!selected && dialog.open) dialog.close();
  }, [selected]);

  const pick = (r: Row) =>
    by === 'candidate' ? [r.candidateDept.trim(), r.candidateFactory.trim()] : [r.voterDept.trim(), r.voterFactory.trim()];
  const depts = useMemo(() => uniq(data.rows.map(r => pick(r)[0])), [data, by]);

  const rows = useMemo(() => {
    const s = q.trim().toLowerCase();
    return data.rows.filter(r => {
      const [d, f] = pick(r);
      return (status === 'SEMUA' || r.status === status) && (!dept || d === dept) && f === factory &&
        (!s || `${r.voter} ${r.candidate} ${r.reason}`.toLowerCase().includes(s));
    });
  }, [data, q, status, by, dept, factory]);

  return (
    <section>
      <div className="grid gap-2.5 md:grid-cols-[minmax(0,1fr)_220px]">
        <input className={field} type="search" placeholder="Cari nama atau alasan" value={q} onChange={e => setQ(e.target.value)} aria-label="Cari" />
        <select className={field} value={status} onChange={e => setStatus(e.target.value)} aria-label="Filter status">
          {statuses.map(s => <option key={s} value={s}>{s === 'SEMUA' ? 'Semua status' : `${s} (${data.counts[s]})`}</option>)}
        </select>
      </div>
      <div className="mt-2.5 grid gap-2.5 md:grid-cols-3">
        <select className={field} aria-label="Filter berdasarkan" value={by}
          onChange={e => { setBy(e.target.value as By); setDept(''); setFactory('ZINUS DREAM INDONESIA'); }}>
          <option value="candidate">Filter: data kandidat</option>
          <option value="voter">Filter: data pemilih</option>
        </select>
        <Select label="Departemen" value={dept} onChange={setDept} options={depts} />
        <FactoryButtons value={factory} onChange={setFactory} />
      </div>
      <p className="mt-2 text-xs text-muted">{rows.length} dari {data.rows.length} respons</p>
      <div className="mt-2 min-w-0 overflow-x-auto rounded-2xl border border-line bg-white shadow-sm">
        <table className="w-full min-w-[900px] border-collapse text-sm">
          <thead>
            <tr className="bg-deep text-left text-white">
              {['Baris', 'Waktu', 'Pemilih', 'Kandidat', 'Alasan', 'Status', 'Catatan', 'Aksi'].map(h =>
                <th key={h} className="whitespace-nowrap px-3 py-3 font-semibold">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.row} className="border-t border-line align-top transition-colors hover:bg-paper/80">
                <td className="px-3 py-3">{r.row}</td>
                <td className="whitespace-nowrap px-3 py-3">{r.time}</td>
                <td className="break-words px-3 py-3"><b>{r.voter}</b><small className="block text-xs text-muted">{r.voterDept}{r.voterFactory && ` · ${r.voterFactory}`} · {r.nik}</small></td>
                <td className="break-words px-3 py-3"><b>{r.candidate}</b><small className="block text-xs text-muted">{r.candidateDept}{r.candidateFactory && ` · ${r.candidateFactory}`}</small></td>
                <td className="px-3 py-3"><p className={clamp} title={r.reason}>{r.reason}</p></td>
                <td className="px-3 py-3"><Badge status={r.status} /></td>
                <td className="px-3 py-3"><p className={clamp} title={r.note}>{r.note}</p></td>
                <td className="px-3 py-3">
                  <button
                    type="button"
                    className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-forest/20 bg-white px-3 py-1.5 text-xs font-semibold text-forest transition-colors hover:bg-forest hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/30"
                    onClick={() => setSelected(r)}
                    aria-label={`Lihat detail respons baris ${r.row}`}
                  >
                    Detail
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && <p className="py-10 text-center text-muted">Tidak ada data.</p>}
      </div>
      {selected && (
        <dialog
          ref={dialogRef}
          aria-labelledby="response-detail-title"
          className="m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-3xl overflow-hidden rounded-3xl border-0 bg-white p-0 text-ink shadow-2xl backdrop:bg-deep/70 backdrop:backdrop-blur-sm"
          onClose={() => setSelected(null)}
          onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
        >
          <div className="max-h-[90vh] overflow-y-auto">
            <header className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line bg-white/95 px-5 py-4 backdrop-blur sm:px-7">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted">Semua Respons</p>
                <h3 id="response-detail-title" className="mt-1 font-display text-xl font-extrabold">Detail respons #{selected.row}</h3>
              </div>
              <button
                type="button"
                autoFocus
                onClick={() => dialogRef.current?.close()}
                className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-xl border border-line text-muted transition hover:bg-paper hover:text-ink"
                aria-label="Tutup detail"
              >
                <svg aria-hidden="true" className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </header>
            <div className="grid gap-5 px-5 py-5 sm:px-7 sm:py-6">
              <dl className="grid gap-4 sm:grid-cols-2">
                {[
                  ['Waktu', selected.time],
                  ['Pemilih', selected.voter],
                  ['NIK', selected.nik],
                  ['Departemen pemilih', selected.voterDept],
                  ['Factory pemilih', selected.voterFactory],
                  ['Kandidat', selected.candidate],
                  ['Departemen kandidat', selected.candidateDept],
                  ['Factory kandidat', selected.candidateFactory],
                  ['Kategori', selected.category],
                  ['Hubungan', selected.relationship],
                ].map(([label, value]) => (
                  <div key={label} className="min-w-0 rounded-xl border border-line bg-paper/70 px-4 py-3">
                    <dt className="text-xs font-medium text-muted">{label}</dt>
                    <dd className="mt-1 break-words font-medium">{value || '—'}</dd>
                  </div>
                ))}
                <div className="min-w-0 rounded-xl border border-line bg-paper/70 px-4 py-3">
                  <dt className="text-xs font-medium text-muted">Status</dt>
                  <dd className="mt-1"><Badge status={selected.status} /></dd>
                </div>
              </dl>
              <section>
                <h4 className="mb-2 text-sm font-bold">Alasan nominasi</h4>
                <p className="whitespace-pre-wrap break-words rounded-xl border border-line bg-white px-4 py-3">{selected.reason || '—'}</p>
              </section>
              <section>
                <h4 className="mb-2 text-sm font-bold">Catatan sistem</h4>
                <p className="whitespace-pre-wrap break-words rounded-xl border border-amber-100 bg-amber-50 px-4 py-3 text-sm text-amber-900">{selected.note || '—'}</p>
              </section>
              {(selected.decision || selected.reviewNote || selected.reviewedBy || selected.reviewedAt) && (
                <section className="grid gap-3 border-t border-line pt-4 sm:grid-cols-2">
                  <h4 className="sm:col-span-2 text-sm font-bold">Keputusan Legal</h4>
                  <div>
                    <p className="text-xs font-medium text-muted">Keputusan</p>
                    <p className="mt-1 font-medium">{selected.decision || '—'}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-muted">Diputuskan oleh</p>
                    <p className="mt-1 font-medium">{selected.reviewedBy || '—'}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-muted">Waktu keputusan</p>
                    <p className="mt-1 font-medium">{selected.reviewedAt || '—'}</p>
                  </div>
                  <div className="sm:col-span-2">
                    <p className="text-xs font-medium text-muted">Catatan Legal</p>
                    <p className="mt-1 whitespace-pre-wrap break-words">{selected.reviewNote || '—'}</p>
                  </div>
                </section>
              )}
            </div>
          </div>
        </dialog>
      )}
    </section>
  );
}