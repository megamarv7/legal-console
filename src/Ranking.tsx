import { useMemo, useState } from 'react';
import type { DashboardData } from './types';
import { FactoryButtons, Nominator, field, uniq } from './ui';

export default function Ranking({ data }: { data: DashboardData }) {
  const [q, setQ] = useState('');
  const [department, setDepartment] = useState<string | null>(null);
  const [factory, setFactory] = useState('ZINUS DREAM INDONESIA');
  const [open, setOpen] = useState<string | null>(null);
  const departments = useMemo(
    () => [...new Set(data.candidates.filter(c => c.factory.trim() === factory).map(c => c.dept.trim()))]
      .sort((a, b) => a.localeCompare(b)),
    [data.candidates, factory],
  );
  const departmentCandidates = useMemo(
    () => department === null ? [] : data.candidates.filter(c => c.dept.trim() === department),
    [data.candidates, department],
  );
  const departmentRows = useMemo(
    () => department === null ? [] : data.rows.filter(r => r.candidateDept.trim() === department),
    [data.rows, department],
  );
  const max = departmentCandidates[0]?.score || 1;

  // Peringkat dihitung per departemen; filter factory dan pencarian tidak mengubah nomor peringkat.
  const rows = useMemo(() => {
    const s = q.trim().toLowerCase();
    return departmentCandidates.map((c, i) => ({ ...c, rank: i + 1 }))
      .filter(c => c.factory.trim() === factory)
      .filter(c =>
        !s || `${c.name} ${c.dept}`.toLowerCase().includes(s) ||
        c.nominators.some(n => `${n.voter} ${n.reason}`.toLowerCase().includes(s)));
  }, [departmentCandidates, q, factory]);

  if (department === null) {
    return (
      <section>
        <div className="mb-5">
          <FactoryButtons value={factory} onChange={setFactory} />
        </div>
        <div className="mb-5">
          <h3 className="font-display text-xl font-extrabold tracking-tight">Pilih departemen</h3>
          <p className="mt-1 text-sm text-muted">Pilih departemen untuk melihat urutan peringkat kandidat.</p>
        </div>
        {departments.length === 0 ? (
          <p className="rounded-2xl border border-line bg-white px-5 py-10 text-center text-muted shadow-sm">Belum ada kandidat dengan suara valid.</p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {departments.map(dept => {
            const candidateCount = data.candidates.filter(c => c.dept.trim() === dept && c.factory.trim() === factory).length;
              return (
                <button
                  key={dept || 'tanpa-departemen'}
                  onClick={() => { setDepartment(dept); setQ(''); setOpen(null); }}
                  className="group flex min-h-28 w-full cursor-pointer items-center justify-between gap-4 rounded-2xl border border-line bg-white p-5 text-left shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-forest/30 hover:shadow-md"
                >
                  <span className="min-w-0">
                    <span className="mb-1 block text-[11px] font-bold uppercase tracking-[0.16em] text-muted">Departemen</span>
                    <strong className="block break-words font-display text-lg font-extrabold text-ink">{dept || 'Tanpa departemen'}</strong>
                    <small className="mt-1 block text-sm text-muted">{candidateCount} kandidat</small>
                  </span>
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-mint text-forest transition group-hover:bg-forest group-hover:text-white">
                    <svg aria-hidden="true" className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </section>
    );
  }

  const scopedRows = factory ? departmentRows.filter(r => r.candidateFactory.trim() === factory) : departmentRows;
  const scopedCandidates = factory ? departmentCandidates.filter(c => c.factory === factory) : departmentCandidates;
  const stats: [number, string, string][] = [
    [scopedRows.length, 'total respons', 'text-forest'],
    [scopedRows.filter(r => r.status === 'VALID').length, 'suara valid', 'text-forest'],
    [scopedRows.filter(r => r.status === 'PERLU REVIEW' && !r.decision).length, 'menunggu review', 'text-amber-700'],
    [scopedCandidates.length, 'kandidat', 'text-forest'],
  ];

  return (
    <section>
      <div className="mb-5">
        <FactoryButtons value={factory} onChange={v => { setFactory(v); setOpen(null); }} />
      </div>
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <button
          onClick={() => { setDepartment(null); setQ(''); setOpen(null); }}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm font-medium text-muted shadow-sm transition hover:border-forest hover:text-forest"
        >
          <svg aria-hidden="true" className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Departemen
        </button>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted">Peringkat departemen</p>
          <h3 className="break-words font-display text-xl font-extrabold tracking-tight">{department || 'Tanpa departemen'}</h3>
        </div>
        <input className={`${field} w-full sm:max-w-xs`} type="search" placeholder="Cari kandidat atau pengusung"
          value={q} onChange={e => setQ(e.target.value)} aria-label="Cari kandidat di departemen ini" />
      </div>
      <div className="mb-4 grid grid-cols-2 gap-3 md:grid-cols-4">
        {stats.map(([v, l, c]) => (
          <div key={l} className="rounded-2xl border border-line bg-white px-4 py-4 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md sm:px-5">
            <b className={`mb-1 block font-display text-3xl font-extrabold leading-tight ${c}`}>{v}</b>
            <span className="text-xs font-medium text-muted sm:text-[13px]">{l}</span>
          </div>
        ))}
      </div>
      {rows.length === 0 && <p className="py-10 text-center text-muted">Tidak ada kandidat yang cocok dengan pencarian, factory, atau departemen ini.</p>}
      {rows.map(c => {
        const isOpen = open === c.key;
        return (
          <article key={c.key} className={`mb-3 overflow-hidden rounded-2xl border bg-white shadow-sm transition-shadow hover:shadow-md ${isOpen ? 'border-forest' : 'border-line'}`}>
            <button aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : c.key)}
              className="grid w-full cursor-pointer grid-cols-[36px_minmax(0,1fr)] items-center gap-3.5 p-4 text-left sm:grid-cols-[44px_minmax(0,1fr)_auto] sm:p-5">
              <span className={`text-center font-display text-2xl font-extrabold ${
                c.rank === 1 ? 'rounded-lg bg-forest py-1 text-white shadow-[inset_0_-3px_0_var(--color-gold)]'
                  : c.rank <= 3 ? 'text-forest' : 'text-muted'}`}>{c.rank}</span>
              <span className="grid min-w-0 gap-0.5">
                <strong className="break-words text-base">{c.name}</strong>
                <small className="break-words text-xs text-muted">{c.dept}{c.factory && ` · ${c.factory}`}</small>
                <span className="mt-2 h-1.5 overflow-hidden rounded-full bg-mint">
                  <i className={`block h-full rounded-full transition-[width] duration-500 ${c.rank === 1 ? 'bg-gold' : 'bg-forest'}`}
                    style={{ width: `${(c.score / max) * 100}%` }} />
                </span>
              </span>
              <span className="col-start-2 grid min-w-0 sm:col-start-auto sm:text-right">
                <b className="font-display text-2xl font-extrabold text-forest">{c.score.toFixed(2)}</b>
                <small className="break-words text-xs text-muted">{c.total} suara · {c.cross} lintas · {c.same} internal</small>
              </span>
            </button>
            {isOpen && (
              <div className="border-t border-line bg-[#fafcfb] px-4 pb-2.5 sm:pl-[74px]">
                {c.nominators.map(n => <Nominator key={n.row} n={n} />)}
              </div>
            )}
          </article>
        );
      })}
    </section>
  );
}