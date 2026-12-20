import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
<<<<<<< HEAD
import { msg } from './api';
import type { Candidate, DashboardData, Decision, Row } from './types';
import { FactoryButtons, Tags, errorBox, field } from './ui';
import { UndoToast, type ToastData } from './shared';
import { downloadFactoryWorkbook, type ExportRow } from './exportExcel';
=======
import type { Candidate, DashboardData } from './types';
import { FactoryButtons, Nominator, field } from './ui';
>>>>>>> b8cf776d943520019cc21632ea524f8b7b5203be

type Ranked = Candidate & { rank: number; tied: boolean };
type Tone = 'gold' | 'silver' | 'bronze' | 'plain';
type Sort = 'az' | 'votes';

const I = {
  trophy: ['M6 9H4.5a2.5 2.5 0 0 1 0-5H6', 'M18 9h1.5a2.5 2.5 0 0 0 0-5H18', 'M4 22h16', 'M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22', 'M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22', 'M18 2H6v7a6 6 0 0 0 12 0V2Z'],
  users: ['M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2', 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z', 'M22 21v-2a4 4 0 0 0-3-3.87', 'M16 3.13a4 4 0 0 1 0 7.75'],
  check: ['M22 11.08V12a10 10 0 1 1-5.93-9.14', 'm9 11 3 3L22 4'],
  clock: ['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z', 'M12 6v6l4 2'],
  doc: ['M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z', 'M14 2v6h6', 'M16 13H8', 'M16 17H8'],
  building: ['M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z', 'M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2', 'M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2', 'M10 6h4', 'M10 10h4', 'M10 14h4', 'M10 18h4'],
  chevron: ['m9 18 6-6-6-6'],
  left: ['m15 18-6-6 6-6'],
  back: ['m12 19-7-7 7-7', 'M19 12H5'],
  search: ['M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z', 'm21 21-4.3-4.3'],
  crown: ['m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7Z', 'M5 20h14'],
  arrow: ['M7 17 17 7', 'M7 7h10v10'],
  info: ['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z', 'M12 16v-4', 'M12 8h.01'],
  close: ['M18 6 6 18', 'm6 6 12 12'],
<<<<<<< HEAD
  x: ['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z', 'm15 9-6 6', 'm9 9 6 6'],
  download: ['M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4', 'm7 10 5 5 5-5', 'M12 15V3'],
=======
>>>>>>> b8cf776d943520019cc21632ea524f8b7b5203be
} as const;

function Ico({ d, className = 'size-5' }: { d: readonly string[]; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className}>
      {d.map(p => <path key={p} d={p} />)}
    </svg>
  );
}

/* ---------- komponen dasar ---------- */
const initials = (n: string) => n.split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();

const AVATAR: Record<Tone, string> = {
  gold: 'bg-gradient-to-br from-[#ffe9a9] via-[#f5c75d] to-[#d99522] text-[#70470b]',
  silver: 'bg-gradient-to-br from-[#f3f5f7] via-[#d9e0e7] to-[#aebac6] text-[#43515e]',
  bronze: 'bg-gradient-to-br from-[#f5d5b5] via-[#dba779] to-[#a96c3e] text-[#633d21]',
  plain: 'bg-gradient-to-br from-[#e3f4eb] to-[#c5e6d5] text-forest',
};
const AVATAR_SIZE = { sm: 'size-9 text-xs', md: 'size-12 text-sm', lg: 'size-[76px] text-2xl' } as const;

function Avatar({ name, tone = 'plain', size = 'md' }: { name: string; tone?: Tone; size?: keyof typeof AVATAR_SIZE }) {
  return (
    <span aria-hidden="true" className={`grid shrink-0 place-items-center rounded-full border-2 border-white font-display font-extrabold shadow-md ${AVATAR[tone]} ${AVATAR_SIZE[size]}`}>
      {initials(name) || '?'}
    </span>
  );
}

const PODIUM: Record<number, { tone: Tone; badge: string; card: string; label: string }> = {
  1: { tone: 'gold', badge: 'bg-gold text-[#68450b]', label: 'Juara 1', card: 'border-[#e8c46b] bg-gradient-to-b from-[#fff8e5] via-white to-white shadow-[0_18px_40px_-22px_rgba(199,148,44,0.55)] md:flex-[1.15] md:py-9' },
  2: { tone: 'silver', badge: 'bg-[#e2e7ec] text-[#52616d]', label: 'Juara 2', card: 'border-[#dce3e9] bg-gradient-to-b from-[#f6f8fa] to-white md:flex-1' },
  3: { tone: 'bronze', badge: 'bg-[#e8c19e] text-[#744622]', label: 'Juara 3', card: 'border-[#e9d3be] bg-gradient-to-b from-[#fff5eb] to-white md:flex-1' },
};

function StatCard({ icon, value, label, accent = false }: { icon: readonly string[]; value: number; label: string; accent?: boolean }) {
  return (
    <div className="flex min-w-0 items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.08] px-3.5 py-3 backdrop-blur-md sm:px-4">
      <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${accent ? 'bg-gold/15 text-[#f7d47e]' : 'bg-white/10 text-white'}`}>
        <Ico d={icon} />
      </span>
      <span className="min-w-0">
        <b className={`block font-display text-2xl font-extrabold leading-none tabular-nums ${accent ? 'text-[#f7d47e]' : 'text-white'}`}>{value.toLocaleString('id-ID')}</b>
        <span className="mt-1 block text-xs font-medium leading-tight text-white/75">{label}</span>
      </span>
    </div>
  );
}

function Hero({ eyebrow, title, text, top, compact = false, children }: {
  eyebrow: string; title: string; text?: string; top?: ReactNode; compact?: boolean; children: ReactNode;
}) {
  return (
    <header className={`relative isolate mb-6 overflow-hidden rounded-3xl text-white shadow-[0_20px_55px_-28px_rgba(0,55,40,0.65)] ${compact ? 'px-5 py-5 sm:px-7' : 'px-5 py-6 sm:px-8 sm:py-8'}`}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 bg-gradient-to-br from-[#003b2e] via-[#075b45] to-[#087557]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-40 -z-10 size-[400px] rounded-full border border-white/[0.08] shadow-[0_0_0_35px_rgba(255,255,255,0.025),0_0_0_75px_rgba(255,255,255,0.02)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 -left-20 -z-10 size-80 rounded-full bg-gold/10 blur-3xl" />
      <div className="relative">
        {top}
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-gold" />
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#f6d47c]">{eyebrow}</p>
        </div>
        <h3 className={`mt-2 max-w-3xl break-words font-display font-extrabold leading-[1.1] tracking-tight ${compact ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-4xl'}`}>{title}</h3>
        {text && <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80">{text}</p>}
        <div className={`grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3 ${compact ? 'mt-5' : 'mt-7'}`}>{children}</div>
      </div>
    </header>
  );
}

function SearchBox({ value, onChange, placeholder, className = '' }: {
  value: string; onChange: (v: string) => void; placeholder: string; className?: string;
}) {
  return (
    <div className={`relative ${className}`}>
      <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-muted"><Ico d={I.search} /></span>
      <input className={`${field} h-11 pl-11! text-sm`} type="search" placeholder={placeholder} aria-label={placeholder}
        value={value} onChange={e => onChange(e.target.value)} />
    </div>
  );
}

function Segmented<T extends string>({ value, onChange, options, label }: {
  value: T; onChange: (v: T) => void; options: { value: T; label: string }[]; label: string;
}) {
  return (
    <div role="group" aria-label={label} className="inline-flex rounded-xl border border-line bg-white p-1 shadow-sm">
      {options.map(o => (
        <button key={o.value} type="button" aria-pressed={value === o.value} onClick={() => onChange(o.value)}
          className={`cursor-pointer rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${value === o.value ? 'bg-forest text-white' : 'text-muted hover:bg-mint hover:text-forest'}`}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

function Empty({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-line bg-white/70 px-5 py-14 text-center">
      <span className="mb-3 grid size-12 place-items-center rounded-2xl bg-mint text-forest"><Ico d={I.doc} className="size-6" /></span>
      <p className="max-w-sm text-sm leading-relaxed text-muted">{children}</p>
    </div>
  );
}

const SeriTag = () => (
  <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-800" title="Skor sama dengan kandidat lain">Seri</span>
);

/* ---------- kartu departemen ---------- */
function DepartmentCard({ dept, count, votes, pending, leader, onClick }: {
  dept: string; count: number; votes: number; pending: number; leader: Candidate; onClick: () => void;
}) {
  return (
    <button type="button" onClick={onClick}
      className="group relative flex w-full cursor-pointer flex-col overflow-hidden rounded-[22px] border border-line bg-white p-5 text-left shadow-sm transition-all duration-300 hover:border-[#a8cbb9] hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest motion-safe:hover:-translate-y-1">
      <span className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-forest via-[#c99a36] to-[#f0d58b] opacity-60 transition group-hover:opacity-100" />
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-muted">Departemen</span>
          <h4 className="mt-1 break-words font-display text-lg font-extrabold leading-snug text-ink">{dept || 'Tanpa departemen'}</h4>
        </div>
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-mint text-forest transition group-hover:bg-forest group-hover:text-white">
          <Ico d={I.arrow} />
        </span>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <div className="rounded-xl bg-paper p-3"><b className="block font-display text-xl font-extrabold text-ink">{count}</b><span className="text-xs text-muted">Kandidat</span></div>
        <div className="rounded-xl bg-paper p-3"><b className="block font-display text-xl font-extrabold text-ink">{votes.toLocaleString('id-ID')}</b><span className="text-xs text-muted">Total suara</span></div>
      </div>
      <div className="mt-3 flex min-w-0 items-center gap-3 rounded-xl border border-[#f0e7d2] bg-[#fffbf1] p-3">
        <Avatar name={leader.name} tone="gold" size="sm" />
        <div className="min-w-0 flex-1">
          <span className="block text-[11px] font-bold uppercase tracking-wider text-[#8a6a2c]">Kandidat teratas</span>
          <span className="block truncate text-sm font-bold text-ink">{leader.name}</span>
        </div>
        <b className="shrink-0 font-display text-lg font-extrabold tabular-nums text-[#7d5a14]">{leader.score.toFixed(2)}</b>
      </div>
      {pending > 0 && (
        <span className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">
          <Ico d={I.clock} className="size-3.5" /> {pending} menunggu review
        </span>
      )}
    </button>
  );
}

/* ---------- podium & daftar ---------- */
function PodiumCard({ c, onOpen }: { c: Ranked; onOpen: () => void }) {
  const s = PODIUM[c.rank];
  return (
    <button type="button" aria-haspopup="dialog" onClick={onOpen}
      className={`group relative flex w-full min-w-0 cursor-pointer flex-col items-center overflow-hidden rounded-[26px] border px-4 py-6 text-center transition-all duration-300 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest motion-safe:hover:-translate-y-1 md:min-w-[14rem] md:max-w-sm ${s.card}`}>
      <span className={`absolute left-4 top-4 grid size-8 place-items-center rounded-full font-display text-sm font-extrabold ${s.badge}`}>{c.rank}</span>
      <span className="mb-4 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.14em] text-[#8a7a4f]">{s.label}{c.tied && <SeriTag />}</span>
      {c.rank === 1 && <span className="mb-2 text-[#c99427]"><Ico d={I.crown} className="size-8" /></span>}
      <div className="relative">
        {c.rank === 1 && <span className="absolute -inset-2 rounded-full border border-[#e9c56f]/60" />}
        <Avatar name={c.name} tone={s.tone} size={c.rank === 1 ? 'lg' : 'md'} />
      </div>
      <strong className="mt-4 max-w-full break-words font-display text-lg font-extrabold text-ink">{c.name}</strong>
      <small className="mt-1 max-w-full break-words text-xs text-muted">{c.dept}{c.factory && ` · ${c.factory}`}</small>
      <div className="my-4 h-px w-full bg-line" />
      <span className="font-display text-4xl font-extrabold leading-none tabular-nums text-forest">{c.score.toFixed(2)}</span>
      <span className="mt-1 text-xs font-semibold text-muted">Skor akhir</span>
      <div className="mt-3 flex w-full flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-muted">
        <span><b className="text-ink">{c.total}</b> suara</span>
        <span><b className="text-ink">{c.cross}</b> lintas</span>
        <span><b className="text-ink">{c.same}</b> internal</span>
      </div>
      <span className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-mint px-4 py-2 text-xs font-bold text-forest transition group-hover:bg-forest group-hover:text-white">
        Lihat {c.total} pengusung <Ico d={I.chevron} className="size-3.5" />
      </span>
    </button>
  );
}

function RankingItem({ c, max, onOpen }: { c: Ranked; max: number; onOpen: () => void }) {
  const tone: Tone = c.rank <= 3 ? PODIUM[c.rank].tone : 'plain';
  const badge = c.rank <= 3 ? PODIUM[c.rank].badge : 'bg-mint text-forest';
  return (
    <button type="button" aria-haspopup="dialog" onClick={onOpen}
      className="group mb-3 grid w-full cursor-pointer grid-cols-[38px_minmax(0,1fr)] items-center gap-3 rounded-[20px] border border-line bg-white p-4 text-left shadow-sm transition-all hover:border-[#a8cbb9] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest sm:grid-cols-[40px_40px_minmax(0,1fr)_auto_20px] sm:gap-4">
      <span className={`grid size-9 place-items-center rounded-full font-display text-sm font-extrabold ${badge}`}>{c.rank}</span>
      <span className="hidden sm:block"><Avatar name={c.name} tone={tone} size="sm" /></span>
      <span className="grid min-w-0 gap-1">
        <strong className="flex flex-wrap items-center gap-2 break-words text-[15px] font-bold text-ink">{c.name}{c.tied && <SeriTag />}</strong>
        <small className="break-words text-xs text-muted">{c.dept}{c.factory && ` · ${c.factory}`}</small>
        <span className="mt-1.5 block h-[6px] w-full overflow-hidden rounded-full bg-mint">
          <i className="block h-full rounded-full bg-gradient-to-r from-forest to-[#46a77c] transition-[width] duration-500" style={{ width: `${Math.min(100, (c.score / max) * 100)}%` }} />
        </span>
      </span>
      <span className="col-start-2 grid sm:col-start-auto sm:text-right">
        <b className="font-display text-xl font-extrabold leading-tight tabular-nums text-forest">{c.score.toFixed(2)}</b>
        <small className="whitespace-nowrap text-xs text-muted">{c.total} suara · {c.cross} lintas · {c.same} internal</small>
      </span>
      <Ico d={I.chevron} className="hidden size-5 text-muted transition group-hover:translate-x-0.5 group-hover:text-forest sm:block" />
    </button>
  );
}

<<<<<<< HEAD
/* ---------- satu pengusung + tombol tolak ---------- */
const QUICK = [
  'Alasan tidak sesuai kategori penilaian.',
  'Alasan tidak spesifik atau tidak relevan.',
  'Alasan perlu klarifikasi lebih lanjut.',
];

function NominatorItem({ n, onReject }: { n: Row; onReject?: (note: string) => Promise<void> }) {
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  async function submit() {
    if (!onReject) return;
    if (note.trim().length < 5) { setErr('Catatan wajib diisi (minimal 5 karakter).'); return; }
    setBusy(true); setErr('');
    try { await onReject(note.trim()); }
    catch (e) { setErr(msg(e)); setBusy(false); }
  }

  return (
    <div className="border-b border-line py-3 last:border-0">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="break-words">
          <b>{n.voter}</b> <small className="text-xs text-muted">{n.voterDept}{n.voterFactory && ` · ${n.voterFactory}`}</small>
          {n.decision === 'DISETUJUI' && <span className="ml-2 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700">Disetujui Legal</span>}
        </span>
        <Tags r={n} />
      </div>
      <p className="mt-1.5 break-words whitespace-pre-wrap">{n.reason}</p>

      {onReject && !open && (
        <button type="button" onClick={() => setOpen(true)}
          className="mt-2 inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-50">
          <Ico d={I.x} className="size-3.5" /> Tolak suara ini
        </button>
      )}
      {onReject && open && (
        <div className="mt-3 rounded-xl border border-red-200 bg-red-50/60 p-3">
          <label htmlFor={`rej-${n.row}`} className="mb-1.5 block text-sm font-semibold text-red-800">Alasan penolakan (wajib)</label>
          <textarea id={`rej-${n.row}`} className={field} rows={2} value={note} onChange={e => setNote(e.target.value)} />
          <div className="mt-2 flex flex-wrap gap-1.5">
            {QUICK.map(t => (
              <button key={t} type="button" onClick={() => setNote(t)}
                className="cursor-pointer rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-muted transition hover:border-red-300 hover:text-red-700">{t}</button>
            ))}
          </div>
          <p className="mt-2 text-xs text-muted">Suara ini tidak akan dihitung. Keputusan tercatat di spreadsheet dan bisa dibatalkan di menu Review Legal.</p>
          <div className="mt-3 flex flex-wrap justify-end gap-2">
            <button type="button" disabled={busy} onClick={() => { setOpen(false); setErr(''); }}
              className="cursor-pointer rounded-lg border border-line bg-white px-3.5 py-2 text-sm font-semibold text-muted transition hover:text-ink disabled:opacity-50">Batal</button>
            <button type="button" disabled={busy} onClick={submit}
              className="cursor-pointer rounded-lg bg-red-600 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-red-700 disabled:opacity-50">{busy ? 'Menyimpan…' : 'Konfirmasi tolak'}</button>
          </div>
          {err && <p className={errorBox} role="alert">{err}</p>}
        </div>
      )}
    </div>
  );
}

/* ---------- detail kandidat (popup) ---------- */
function CandidateDialog({ c, index, total, onClose, onGo, onReject, toast, onUndo, onCloseToast }: {
  c: Ranked; index: number; total: number; onClose: () => void; onGo: (d: number) => void;
  onReject?: (row: number, note: string) => Promise<void>; toast: ToastData | null; onUndo: () => void; onCloseToast: () => void;
=======
/* ---------- detail kandidat (popup) ---------- */
function CandidateDialog({ c, index, total, onClose, onGo }: {
  c: Ranked; index: number; total: number; onClose: () => void; onGo: (d: number) => void;
>>>>>>> b8cf776d943520019cc21632ea524f8b7b5203be
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const body = useRef<HTMLDivElement>(null);
  useEffect(() => { const d = ref.current; if (d && !d.open) d.showModal(); }, []);
  useEffect(() => { body.current?.scrollTo({ top: 0 }); }, [c.key]);
  const tone: Tone = c.rank <= 3 ? PODIUM[c.rank].tone : 'plain';
  const navBtn = 'inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-line bg-white px-3.5 py-2 text-sm font-semibold text-forest transition hover:border-forest disabled:cursor-default disabled:opacity-40 disabled:hover:border-line';

  return (
    <dialog ref={ref} aria-labelledby="cand-title" onClose={onClose}
      onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
      onKeyDown={e => { if (e.key === 'ArrowLeft') onGo(-1); if (e.key === 'ArrowRight') onGo(1); }}
<<<<<<< HEAD
      className="m-auto max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-3xl overflow-hidden rounded-3xl border-0 bg-white p-0 text-ink shadow-2xl backdrop:bg-deep/70 backdrop:backdrop-blur-sm max-sm:h-dvh max-sm:max-h-none max-sm:w-full max-sm:max-w-none max-sm:rounded-none">
      <div className="flex max-h-[92dvh] flex-col max-sm:h-dvh max-sm:max-h-none">
=======
      className="m-auto max-h-[92vh] w-[calc(100%-1.5rem)] max-w-3xl overflow-hidden rounded-3xl border-0 bg-white p-0 text-ink shadow-2xl backdrop:bg-deep/70 backdrop:backdrop-blur-sm">
      <div className="flex max-h-[92vh] flex-col">
>>>>>>> b8cf776d943520019cc21632ea524f8b7b5203be
        <header className="flex items-start gap-4 border-b border-line bg-paper px-5 py-4 sm:px-6">
          <Avatar name={c.name} tone={tone} size="md" />
          <div className="min-w-0 flex-1">
            <p className="flex flex-wrap items-center gap-2 text-xs font-semibold text-muted">Peringkat {c.rank} {c.tied && <SeriTag />}</p>
            <h3 id="cand-title" className="break-words font-display text-xl font-extrabold">{c.name}</h3>
            <p className="break-words text-sm text-muted">{c.dept}{c.factory && ` · ${c.factory}`}</p>
          </div>
          <button type="button" autoFocus onClick={() => ref.current?.close()} aria-label="Tutup"
            className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-xl border border-line bg-white text-muted transition hover:text-ink">
            <Ico d={I.close} className="size-4" />
          </button>
        </header>

        <div className="grid grid-cols-2 gap-2 border-b border-line px-5 py-4 sm:grid-cols-4 sm:px-6">
          {([['Skor akhir', c.score.toFixed(2)], ['Total suara', c.total], ['Suara lintas', c.cross], ['Suara internal', c.same]] as const).map(([l, v]) => (
            <div key={l} className="rounded-xl bg-paper px-3 py-2.5">
              <b className="block font-display text-xl font-extrabold tabular-nums text-forest">{v}</b>
              <span className="text-xs text-muted">{l}</span>
            </div>
          ))}
        </div>

        <div ref={body} className="min-h-0 flex-1 overflow-y-auto px-5 pb-2 sm:px-6">
          <h4 className="sticky top-0 z-10 flex items-center gap-2 bg-white py-3 font-display text-base font-extrabold">
            <Ico d={I.users} className="size-5 text-forest" /> Pengusung ({c.nominators.length})
          </h4>
          {c.nominators.length === 0
            ? <p className="py-6 text-center text-sm text-muted">Belum ada data pengusung.</p>
<<<<<<< HEAD
            : c.nominators.map(n => <NominatorItem key={n.row} n={n} onReject={onReject ? note => onReject(n.row, note) : undefined} />)}
=======
            : c.nominators.map(n => <Nominator key={n.row} n={n} />)}
>>>>>>> b8cf776d943520019cc21632ea524f8b7b5203be
        </div>

        <footer className="flex items-center justify-between gap-3 border-t border-line bg-paper px-5 py-3 sm:px-6">
          <button type="button" className={navBtn} disabled={index <= 0} onClick={() => onGo(-1)}><Ico d={I.left} className="size-4" /> Sebelumnya</button>
          <span className="text-xs text-muted">{index >= 0 ? `${index + 1} dari ${total}` : ''}</span>
          <button type="button" className={navBtn} disabled={index < 0 || index >= total - 1} onClick={() => onGo(1)}>Berikutnya <Ico d={I.chevron} className="size-4" /></button>
        </footer>
<<<<<<< HEAD
        <UndoToast toast={toast} onUndo={onUndo} onClose={onCloseToast} />
=======
>>>>>>> b8cf776d943520019cc21632ea524f8b7b5203be
      </div>
    </dialog>
  );
}

/* ---------- halaman ---------- */
<<<<<<< HEAD
export default function Ranking({ data, onReview, onExport }: {
  data: DashboardData;
  onReview?: (row: number, decision: Decision, note: string) => Promise<void>;
  onExport?: (factory: string) => Promise<ExportRow[]>;
}) {
=======
export default function Ranking({ data }: { data: DashboardData }) {
>>>>>>> b8cf776d943520019cc21632ea524f8b7b5203be
  const [q, setQ] = useState('');
  const [deptQ, setDeptQ] = useState('');
  const [sort, setSort] = useState<Sort>('az');
  const [department, setDepartment] = useState<string | null>(null);
  const [factory, setFactory] = useState('ZINUS DREAM INDONESIA');
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const factoryName = factory.replace(/ INDONESIA$/, '');
<<<<<<< HEAD
  const [toast, setToast] = useState<ToastData | null>(null);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 9000);
    return () => clearTimeout(t);
  }, [toast]);

  // Tolak satu suara (pengusung) langsung dari daftar pengusung kandidat.
  const reject = onReview ? async (row: number, note: string) => {
    const r = data.rows.find(x => x.row === row);
    await onReview(row, 'DITOLAK', note);
    setToast({ row, undo: true, text: `Suara ditolak: ${r?.voter ?? ''} → ${r?.candidate ?? ''}` });
  } : undefined;
  async function undo() {
    if (!toast || !onReview) return;
    const row = toast.row;
    setToast(null);
    try { await onReview(row, 'RESET', ''); }
    catch (e) { setToast({ row, undo: false, text: `Gagal membatalkan: ${msg(e)}` }); }
  }
=======
>>>>>>> b8cf776d943520019cc21632ea524f8b7b5203be

  // Setiap factory adalah kontes terpisah: seluruh daftar dan peringkat dihitung dalam satu factory.
  const factoryCandidates = useMemo(
    () => data.candidates.filter(c => c.factory.trim() === factory),
    [data.candidates, factory],
  );
  const deptInfo = useMemo(() => {
    const m = new Map<string, { count: number; votes: number; leader: Candidate }>();
    factoryCandidates.forEach(c => {
      const k = c.dept.trim();
      const cur = m.get(k);
      if (!cur) m.set(k, { count: 1, votes: c.total, leader: c }); // daftar sudah urut skor
      else { cur.count += 1; cur.votes += c.total; }
    });
    return m;
  }, [factoryCandidates]);
  const pendingByDept = useMemo(() => {
    const m = new Map<string, number>();
    data.rows.forEach(r => {
      if (r.candidateFactory.trim() === factory && r.status === 'PERLU REVIEW' && !r.decision) {
        const k = r.candidateDept.trim();
        m.set(k, (m.get(k) ?? 0) + 1);
      }
    });
    return m;
  }, [data.rows, factory]);
  const pendingInFactory = useMemo(() => [...pendingByDept.values()].reduce((a, b) => a + b, 0), [pendingByDept]);
  const departments = useMemo(
    () => [...deptInfo.keys()].sort((a, b) =>
      sort === 'votes' ? (deptInfo.get(b)!.votes - deptInfo.get(a)!.votes || a.localeCompare(b)) : a.localeCompare(b)),
    [deptInfo, sort],
  );

  // Skor sama berbagi nomor peringkat yang sama (misal 1, 1, 3) dan diberi tanda "Seri".
  const ranked = useMemo<Ranked[]>(() => {
    if (department === null) return [];
    const list = factoryCandidates.filter(c => c.dept.trim() === department);
    const same = (a: Candidate, b: Candidate) => Math.abs(a.score - b.score) < 1e-9;
    return list.map(c => ({
      ...c,
      rank: list.findIndex(x => same(x, c)) + 1,
      tied: list.filter(x => same(x, c)).length > 1,
    }));
  }, [factoryCandidates, department]);
  const deptRows = useMemo(
    () => department === null ? [] : data.rows.filter(r =>
      r.candidateDept.trim() === department && r.candidateFactory.trim() === factory),
    [data.rows, department, factory],
  );
  const searching = q.trim() !== '';
  const visible = useMemo(() => {
    const s = q.trim().toLowerCase();
    return !s ? ranked : ranked.filter(c =>
      `${c.name} ${c.dept}`.toLowerCase().includes(s) ||
      c.nominators.some(n => `${n.voter} ${n.reason}`.toLowerCase().includes(s)));
  }, [ranked, q]);

  const resetView = () => { setDepartment(null); setQ(''); setSelectedKey(null); };
<<<<<<< HEAD

  // Unduh Excel per factory: satu sheet per departemen, kolom kandidat di depan lalu data pemilih sesuai spreadsheet.
  const [exporting, setExporting] = useState(false);
  async function exportFactory() {
    setExporting(true);
    try {
      const details = onExport ? await onExport(factory) : [];
      await downloadFactoryWorkbook(factoryName, factoryCandidates, details);
    }
    catch (e) { setToast({ row: 0, undo: false, text: `Gagal mengunduh: ${msg(e)}` }); }
    finally { setExporting(false); }
  }

  const factorySwitch = (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <FactoryButtons value={factory} onChange={f => { setFactory(f); resetView(); setDeptQ(''); }} />
      <button type="button" onClick={exportFactory} disabled={exporting || factoryCandidates.length === 0}
        className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-line bg-white px-4 py-2.5 text-sm font-semibold text-forest shadow-sm sm:w-auto transition hover:border-forest disabled:cursor-default disabled:opacity-50">
        <Ico d={I.download} className="size-4" /> {exporting ? 'Menyiapkan…' : `Unduh Excel · ${factoryName}`}
      </button>
=======
  const factorySwitch = (
    <div className="mb-5">
      <FactoryButtons value={factory} onChange={f => { setFactory(f); resetView(); setDeptQ(''); }} />
>>>>>>> b8cf776d943520019cc21632ea524f8b7b5203be
    </div>
  );

  /* ===== 1. Pilih departemen ===== */
  if (department === null) {
    const s = deptQ.trim().toLowerCase();
    const shown = departments.filter(d => !s || d.toLowerCase().includes(s));
    const totalVotes = factoryCandidates.reduce((n, c) => n + c.total, 0);

    return (
      <section className="min-w-0">
        {factorySwitch}
        <Hero eyebrow={`Unsung Heroes 2026 · ${factoryName}`} title="Peringkat Unsung Heroes"
          text="Pilih departemen untuk melihat kandidat dengan skor tertinggi, siapa yang mengusung, dan alasannya.">
          <StatCard icon={I.building} value={departments.length} label="Departemen" />
          <StatCard icon={I.users} value={factoryCandidates.length} label="Total kandidat" />
          <StatCard icon={I.check} value={totalVotes} label="Suara valid" />
          <StatCard icon={I.clock} value={pendingInFactory} label="Menunggu review" accent />
        </Hero>

        <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h3 className="font-display text-xl font-extrabold tracking-tight">Pilih departemen</h3>
            <p className="mt-0.5 text-sm text-muted">{shown.length} departemen di {factoryName}</p>
          </div>
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <Segmented<Sort> label="Urutkan departemen" value={sort} onChange={setSort}
              options={[{ value: 'az', label: 'A–Z' }, { value: 'votes', label: 'Suara terbanyak' }]} />
            <SearchBox value={deptQ} onChange={setDeptQ} placeholder="Cari departemen" className="w-full sm:w-64" />
          </div>
        </div>

        {shown.length === 0 ? (
          <Empty>{departments.length === 0 ? 'Belum ada kandidat dengan suara valid di factory ini.' : 'Tidak ada departemen yang cocok dengan pencarian.'}</Empty>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {shown.map(dept => {
              const info = deptInfo.get(dept)!;
              return (
                <DepartmentCard key={dept || 'tanpa-departemen'} dept={dept} count={info.count} votes={info.votes}
                  pending={pendingByDept.get(dept) ?? 0} leader={info.leader}
                  onClick={() => { setDepartment(dept); setQ(''); setSelectedKey(null); }} />
              );
            })}
          </div>
        )}
<<<<<<< HEAD
        <UndoToast toast={toast} onUndo={undo} onClose={() => setToast(null)} />
=======
>>>>>>> b8cf776d943520019cc21632ea524f8b7b5203be
      </section>
    );
  }

  /* ===== 2. Peringkat dalam departemen ===== */
  const podium = searching ? [] : ranked.filter(c => c.rank <= 3);
  const usePodium = podium.length > 0 && podium.length <= 4; // terlalu banyak seri: tampilkan daftar saja
  const rest = searching ? visible : usePodium ? ranked.filter(c => c.rank > 3) : ranked;
  const max = ranked[0]?.score || 1;
  const selected = ranked.find(c => c.key === selectedKey) ?? null;
  const selectedIndex = selected ? visible.findIndex(c => c.key === selected.key) : -1;
  const go = (d: number) => {
    const next = visible[selectedIndex + d];
    if (next) setSelectedKey(next.key);
  };

  return (
    <section className="min-w-0">
      {factorySwitch}
      <Hero compact eyebrow={`Unsung Heroes 2026 · ${factoryName}`} title={department || 'Tanpa departemen'}
        top={
          <button type="button" onClick={resetView}
            className="mb-4 inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/20 bg-white/[0.08] px-3.5 py-2 text-sm font-semibold text-white/90 transition hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
            <Ico d={I.back} className="size-4" /> Semua departemen
          </button>
        }>
        <StatCard icon={I.doc} value={deptRows.length} label="Total respons" />
        <StatCard icon={I.check} value={deptRows.filter(r => r.status === 'VALID').length} label="Suara valid" />
        <StatCard icon={I.clock} value={deptRows.filter(r => r.status === 'PERLU REVIEW' && !r.decision).length} label="Menunggu review" accent />
        <StatCard icon={I.trophy} value={ranked.length} label="Total kandidat" />
      </Hero>

      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h3 className="font-display text-xl font-extrabold tracking-tight">{searching ? 'Hasil pencarian' : 'Peringkat kandidat'}</h3>
          <p className="mt-0.5 text-sm text-muted">
            {searching ? `${visible.length} kandidat ditemukan` : `${ranked.length} kandidat · klik kandidat untuk melihat pengusung`}
          </p>
        </div>
        <SearchBox value={q} onChange={setQ} placeholder="Cari kandidat atau pengusung" className="w-full sm:w-80" />
      </div>

      <details className="group mb-6 rounded-2xl border border-line bg-white px-4 py-3 text-sm">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold text-ink [&::-webkit-details-marker]:hidden">
          <span className="inline-flex items-center gap-2"><Ico d={I.info} className="size-5 text-forest" /> Cara perhitungan skor</span>
          <Ico d={I.chevron} className="size-4 text-muted transition group-open:rotate-90" />
        </summary>
        <p className="mt-3 leading-relaxed text-muted">
          Skor akhir = <b className="text-forest">60%</b> porsi suara lintas departemen + <b className="text-amber-700">40%</b> porsi suara
          satu departemen. Hanya suara berstatus valid yang dihitung. Kandidat dengan skor sama berbagi peringkat yang sama dan diberi tanda Seri.
        </p>
      </details>

      {ranked.length === 0 && <Empty>Belum ada kandidat di departemen ini untuk {factoryName}.</Empty>}
      {ranked.length > 0 && visible.length === 0 && <Empty>Tidak ada kandidat yang cocok dengan pencarian.</Empty>}

      {usePodium && !searching && (
        <div className="mb-8 flex flex-col gap-3 md:flex-row md:flex-wrap md:items-end md:justify-center">
          {podium.map(c => <PodiumCard key={c.key} c={c} onOpen={() => setSelectedKey(c.key)} />)}
        </div>
      )}

      {rest.length > 0 && (
        <div>
          {usePodium && !searching && <h4 className="mb-3 font-display text-lg font-extrabold tracking-tight">Peringkat berikutnya</h4>}
          {rest.map(c => <RankingItem key={c.key} c={c} max={max} onOpen={() => setSelectedKey(c.key)} />)}
        </div>
      )}

      {selected && (
        <CandidateDialog c={selected} index={selectedIndex} total={visible.length}
<<<<<<< HEAD
          onClose={() => setSelectedKey(null)} onGo={go}
          onReject={reject} toast={toast} onUndo={undo} onCloseToast={() => setToast(null)} />
      )}
      {!selected && <UndoToast toast={toast} onUndo={undo} onClose={() => setToast(null)} />}
=======
          onClose={() => setSelectedKey(null)} onGo={go} />
      )}
>>>>>>> b8cf776d943520019cc21632ea524f8b7b5203be
    </section>
  );
}