import { useState } from 'react';
import { msg } from './api';
import type { DashboardData, Decision, Row } from './types';
import { Badge, FactoryButtons, Tags, btn, btnDanger, btnPrimary, errorBox, field } from './ui';

type OnReview = (row: number, decision: Decision, note: string) => Promise<void>;

export default function Review({ data, onReview }: { data: DashboardData; onReview: OnReview }) {
  const [tab, setTab] = useState<'pending' | 'done'>('pending');
  const [factory, setFactory] = useState('ZINUS DREAM INDONESIA');
  const pendingByFactory: Record<string, number> = {};
  for (const row of data.rows) {
    if (row.status === 'PERLU REVIEW' && !row.decision) {
      const candidateFactory = row.candidateFactory.trim();
      pendingByFactory[candidateFactory] = (pendingByFactory[candidateFactory] ?? 0) + 1;
    }
  }
  const pending = data.rows.filter(r => r.status === 'PERLU REVIEW' && !r.decision && r.candidateFactory.trim() === factory);
  const done = data.rows.filter(r => r.decision && r.candidateFactory.trim() === factory);
  const list = tab === 'pending' ? pending : done;
  const tabCls = (on: boolean) =>
    `cursor-pointer rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${on ? 'bg-forest text-white shadow-sm' : 'text-muted hover:bg-mint hover:text-forest'}`;

  return (
    <section>
      <div className="mb-5 inline-flex max-w-full flex-wrap gap-1.5 rounded-xl border border-line bg-white p-1.5 shadow-sm">
        <button className={tabCls(tab === 'pending')} onClick={() => setTab('pending')}>Menunggu ({pending.length})</button>
        <button className={tabCls(tab === 'done')} onClick={() => setTab('done')}>Sudah diputuskan ({done.length})</button>
      </div>
      <div className="mb-5">
        <FactoryButtons value={factory} onChange={setFactory} pendingCounts={pendingByFactory} />
      </div>
      {list.length === 0 && (
        <p className="py-10 text-center text-muted">
          {tab === 'pending' ? 'Tidak ada respons yang menunggu review Legal.' : 'Belum ada keputusan Legal.'}
        </p>
      )}
      {list.map(r => <ReviewCard key={r.row} r={r} onReview={onReview} />)}
    </section>
  );
}

function ReviewCard({ r, onReview }: { r: Row; onReview: OnReview }) {
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  async function act(decision: Decision) {
    if (decision === 'DITOLAK' && note.trim().length < 5) { setErr('Catatan wajib diisi untuk penolakan.'); return; }
    setBusy(true); setErr('');
    try { await onReview(r.row, decision, note.trim()); }
    catch (e) { setErr(msg(e)); setBusy(false); }
  }

  return (
    <article className="mb-4 rounded-2xl border border-line bg-white px-4 py-4 shadow-sm sm:px-5 sm:py-5">
      <header className="mb-2 flex flex-wrap items-baseline gap-3">
        <div className="break-words"><strong>{r.voter}</strong> <small className="block text-xs text-muted">{r.voterDept}{r.voterFactory && ` · ${r.voterFactory}`} · NIK {r.nik}</small></div>
        <span className="text-xs font-medium uppercase tracking-wide text-muted">mengusung</span>
        <div className="break-words"><strong>{r.candidate}</strong> <small className="block text-xs text-muted">{r.candidateDept}{r.candidateFactory && ` · ${r.candidateFactory}`}</small></div>
      </header>
      <div className="flex flex-wrap items-center gap-2"><Tags r={r} /><small className="text-xs text-muted">{r.time}</small></div>
      <p className="mt-1.5 break-words whitespace-pre-wrap">{r.reason}</p>
      <p className="my-3 break-words rounded-xl border border-amber-100 bg-amber-50 px-3.5 py-3 text-sm text-amber-900"><b>Temuan sistem:</b> {r.note}</p>

      {r.decision ? (
        <div className="flex flex-wrap items-center gap-2.5 text-sm">
          <Badge status={r.decision === 'DISETUJUI' ? 'VALID' : 'DITOLAK LEGAL'} />
          <span>{r.decision === 'DISETUJUI' ? 'Disetujui' : 'Ditolak'} oleh {r.reviewedBy} · {r.reviewedAt}</span>
          {r.reviewNote && <p className="basis-full">Catatan: {r.reviewNote}</p>}
          <button className={btn} disabled={busy} onClick={() => act('RESET')}>Batalkan keputusan</button>
        </div>
      ) : (
        <div className="grid items-start gap-2 md:grid-cols-[1fr_auto_auto]">
          <textarea className={field} rows={2} placeholder="Catatan Legal (wajib jika menolak)" value={note} onChange={e => setNote(e.target.value)} />
          <button className={btnPrimary} disabled={busy} onClick={() => act('DISETUJUI')}>Setujui</button>
          <button className={btnDanger} disabled={busy} onClick={() => act('DITOLAK')}>Tolak</button>
        </div>
      )}
      {err && <p className={errorBox} role="alert">{err}</p>}
    </article>
  );
}