import { useEffect, useState } from 'react';
import { msg } from './api';
import type { DashboardData, Decision, Row } from './types';
import { Badge, FactoryButtons, Tags, btn, btnDanger, btnPrimary, errorBox, field } from './ui';
import { Empty, I, Ico, PageHero, Person, SearchBox, Segmented, StatCard } from './shared';

type OnReview = (row: number, decision: Decision, note: string) => Promise<void>;
type Tab = 'pending' | 'done';
type Outcome = 'ALL' | 'DISETUJUI' | 'DITOLAK';
type Toast = { row: number; text: string; undo: boolean };

const QUICK = [
  'Hubungan dengan kandidat tidak sesuai departemen.',
  'Alasan tidak cukup spesifik.',
  'Data pemilih atau kandidat tidak sesuai.',
];
const sub = (dept: string, factory: string) => `${dept}${factory ? ` · ${factory}` : ''}`;

export default function Review({ data, onReview }: { data: DashboardData; onReview: OnReview }) {
  const [tab, setTab] = useState<Tab>('pending');
  const [factory, setFactory] = useState('ZINUS DREAM INDONESIA');
  const [outcome, setOutcome] = useState<Outcome>('ALL');
  const [q, setQ] = useState('');
  const [toast, setToast] = useState<Toast | null>(null);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 9000);
    return () => clearTimeout(t);
  }, [toast]);

  const pendingByFactory: Record<string, number> = {};
  for (const row of data.rows) {
    if (row.status === 'PERLU REVIEW' && !row.decision) {
      const candidateFactory = row.candidateFactory.trim();
      pendingByFactory[candidateFactory] = (pendingByFactory[candidateFactory] ?? 0) + 1;
    }
  }
  const inFactory = data.rows.filter(r => r.candidateFactory.trim() === factory);
  const pending = inFactory.filter(r => r.status === 'PERLU REVIEW' && !r.decision);
  const done = inFactory.filter(r => r.decision);
  const approved = done.filter(r => r.decision === 'DISETUJUI').length;
  const s = q.trim().toLowerCase();
  const list = (tab === 'pending' ? pending : done.filter(r => outcome === 'ALL' || r.decision === outcome))
    .filter(r => !s || `${r.voter} ${r.candidate} ${r.reason}`.toLowerCase().includes(s));
  const factoryName = factory.replace(/ INDONESIA$/, '');
  const other = Object.entries(pendingByFactory).find(([f, n]) => f !== factory && n > 0);

  async function handle(row: number, decision: Decision, note: string) {
    const r = data.rows.find(x => x.row === row);
    await onReview(row, decision, note);
    setToast(decision === 'RESET' ? null : {
      row, undo: true,
      text: `${decision === 'DISETUJUI' ? 'Disetujui' : 'Ditolak'}: ${r?.voter ?? ''} → ${r?.candidate ?? ''}`,
    });
  }
  async function undo() {
    if (!toast) return;
    const row = toast.row;
    setToast(null);
    try { await onReview(row, 'RESET', ''); }
    catch (e) { setToast({ row, undo: false, text: `Gagal membatalkan: ${msg(e)}` }); }
  }

  return (
    <section className="min-w-0">
      <div className="mb-5">
        <FactoryButtons value={factory} onChange={setFactory} pendingCounts={pendingByFactory} />
      </div>

      <PageHero eyebrow={`Unsung Heroes 2026 · ${factoryName}`} title="Review Legal"
        text="Periksa respons yang tidak memenuhi kriteria. Disetujui masuk ke penilaian, ditolak tidak dihitung. Setiap keputusan tercatat di spreadsheet.">
        <StatCard icon={I.clock} value={pending.length} label="Menunggu" accent />
        <StatCard icon={I.check} value={approved} label="Disetujui" />
        <StatCard icon={I.x} value={done.length - approved} label="Ditolak" />
        <StatCard icon={I.doc} value={pending.length + done.length} label="Total review" />
      </PageHero>

      <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2.5">
          <Segmented<Tab> label="Status review" value={tab} onChange={setTab} options={[
            { value: 'pending', label: `Menunggu (${pending.length})` },
            { value: 'done', label: `Sudah diputuskan (${done.length})` },
          ]} />
          {tab === 'done' && (
            <Segmented<Outcome> label="Hasil keputusan" value={outcome} onChange={setOutcome} options={[
              { value: 'ALL', label: 'Semua' }, { value: 'DISETUJUI', label: 'Disetujui' }, { value: 'DITOLAK', label: 'Ditolak' },
            ]} />
          )}
        </div>
        <SearchBox value={q} onChange={setQ} placeholder="Cari nama atau alasan" className="w-full lg:w-80" />
      </div>

      {list.length === 0 && (
        <Empty>
          <p>
            {s ? 'Tidak ada respons yang cocok dengan pencarian.'
              : tab === 'pending' ? `Tidak ada respons yang menunggu review di ${factoryName}.` : 'Belum ada keputusan Legal.'}
          </p>
          {tab === 'pending' && !s && other && (
            <button type="button" onClick={() => setFactory(other[0])}
              className="mt-4 cursor-pointer rounded-xl bg-amber-100 px-4 py-2 text-sm font-bold text-amber-800 transition hover:bg-amber-200">
              Ada {other[1]} menunggu di {other[0].replace(/ INDONESIA$/, '')}. Buka
            </button>
          )}
        </Empty>
      )}
      {list.map(r => <ReviewCard key={r.row} r={r} onReview={handle} />)}

      {toast && (
        <div role="status" aria-live="polite"
<<<<<<< HEAD
          className="fixed bottom-20 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 items-center gap-3 rounded-2xl bg-deep px-4 py-3 text-sm text-white shadow-2xl lg:bottom-4">
=======
          className="fixed bottom-4 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 items-center gap-3 rounded-2xl bg-deep px-4 py-3 text-sm text-white shadow-2xl">
>>>>>>> b8cf776d943520019cc21632ea524f8b7b5203be
          <Ico d={toast.undo ? I.check : I.alert} className="size-5 shrink-0 text-gold" />
          <span className="min-w-0 flex-1 break-words">{toast.text}</span>
          {toast.undo && (
            <button type="button" onClick={undo}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 font-semibold transition hover:bg-white/20">
              <Ico d={I.undo} className="size-4" /> Urungkan
            </button>
          )}
          <button type="button" aria-label="Tutup" onClick={() => setToast(null)} className="shrink-0 cursor-pointer text-white/70 hover:text-white">
            <Ico d={I.close} className="size-4" />
          </button>
        </div>
      )}
    </section>
  );
}

function ReviewCard({ r, onReview }: { r: Row; onReview: OnReview }) {
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const accent = !r.decision ? 'border-l-amber-400' : r.decision === 'DISETUJUI' ? 'border-l-emerald-500' : 'border-l-red-500';

  async function act(decision: Decision) {
    if (decision === 'DITOLAK' && note.trim().length < 5) { setErr('Catatan wajib diisi untuk penolakan.'); return; }
    setBusy(true); setErr('');
    try { await onReview(r.row, decision, note.trim()); }
    catch (e) { setErr(msg(e)); setBusy(false); }
  }

  return (
    <article className={`mb-4 overflow-hidden rounded-2xl border border-l-4 border-line bg-white shadow-sm ${accent}`}>
      <div className="px-4 py-4 sm:px-5 sm:py-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-muted">Baris #{r.row} · {r.time}</span>
          <Tags r={r} />
        </div>

        <div className="mt-4 grid items-center gap-3 md:grid-cols-[1fr_auto_1fr]">
          <Person label="Pemilih" name={r.voter} sub={`${sub(r.voterDept, r.voterFactory)} · NIK ${r.nik}`} />
          <span aria-hidden="true" className="hidden size-9 place-items-center rounded-full bg-mint text-forest md:grid"><Ico d={I.arrow} className="size-4" /></span>
          <Person label="Mengusung" name={r.candidate} sub={sub(r.candidateDept, r.candidateFactory)} />
        </div>

        <blockquote className="mt-4 whitespace-pre-wrap break-words rounded-xl border-l-4 border-mint bg-paper px-4 py-3 leading-relaxed">{r.reason}</blockquote>

        <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-3 text-sm text-amber-900">
          <Ico d={I.alert} className="mt-0.5 size-4 shrink-0" />
          <p className="break-words"><b>Temuan sistem:</b> {r.note}</p>
        </div>
      </div>

      <div className="border-t border-line bg-paper/60 px-4 py-4 sm:px-5">
        {r.decision ? (
          <div className="flex flex-wrap items-center gap-2.5 text-sm">
            <Badge status={r.decision === 'DISETUJUI' ? 'VALID' : 'DITOLAK LEGAL'} />
            <span className="min-w-0 flex-1 break-words">{r.decision === 'DISETUJUI' ? 'Disetujui' : 'Ditolak'} oleh <b>{r.reviewedBy}</b> · {r.reviewedAt}</span>
            <button className={btn} disabled={busy} onClick={() => act('RESET')}>{busy ? 'Menyimpan…' : 'Batalkan keputusan'}</button>
            {r.reviewNote && <p className="basis-full break-words text-muted">Catatan: {r.reviewNote}</p>}
          </div>
        ) : (
          <div>
            <label htmlFor={`note-${r.row}`} className="mb-1.5 block text-sm font-semibold">Catatan Legal <span className="font-normal text-muted">(wajib jika menolak)</span></label>
            <textarea id={`note-${r.row}`} className={field} rows={2} value={note} onChange={e => setNote(e.target.value)} />
            <div className="mt-2 flex flex-wrap gap-1.5" aria-label="Catatan cepat">
              {QUICK.map(t => (
                <button key={t} type="button" onClick={() => setNote(t)}
                  className="cursor-pointer rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-muted transition hover:border-forest hover:text-forest">
                  {t}
                </button>
              ))}
            </div>
<<<<<<< HEAD
            <div className="mt-4 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:justify-end">
              <button className={`${btnDanger} inline-flex items-center justify-center gap-2`} disabled={busy} onClick={() => act('DITOLAK')}><Ico d={I.x} className="size-4" /> {busy ? 'Menyimpan…' : 'Tolak'}</button>
              <button className={`${btnPrimary} inline-flex items-center justify-center gap-2`} disabled={busy} onClick={() => act('DISETUJUI')}><Ico d={I.check} className="size-4" /> {busy ? 'Menyimpan…' : 'Setujui'}</button>
=======
            <div className="mt-4 flex flex-wrap items-center justify-end gap-2">
              <button className={`${btnDanger} inline-flex items-center gap-2`} disabled={busy} onClick={() => act('DITOLAK')}><Ico d={I.x} className="size-4" /> {busy ? 'Menyimpan…' : 'Tolak'}</button>
              <button className={`${btnPrimary} inline-flex items-center gap-2`} disabled={busy} onClick={() => act('DISETUJUI')}><Ico d={I.check} className="size-4" /> {busy ? 'Menyimpan…' : 'Setujui'}</button>
>>>>>>> b8cf776d943520019cc21632ea524f8b7b5203be
            </div>
          </div>
        )}
        {err && <p className={errorBox} role="alert">{err}</p>}
      </div>
    </article>
  );
}