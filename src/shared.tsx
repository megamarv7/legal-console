import type { ReactNode } from 'react';
import { field } from './ui';

export const I = {
  search: ['M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z', 'm21 21-4.3-4.3'],
  doc: ['M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z', 'M14 2v6h6', 'M16 13H8', 'M16 17H8'],
  clock: ['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z', 'M12 6v6l4 2'],
  check: ['M22 11.08V12a10 10 0 1 1-5.93-9.14', 'm9 11 3 3L22 4'],
  x: ['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z', 'm15 9-6 6', 'm9 9 6 6'],
  alert: ['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z', 'M12 8v4', 'M12 16h.01'],
  arrow: ['M5 12h14', 'm12 5 7 7-7 7'],
  chevron: ['m9 18 6-6-6-6'],
  left: ['m15 18-6-6 6-6'],
  close: ['M18 6 6 18', 'm6 6 12 12'],
  download: ['M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4', 'm7 10 5 5 5-5', 'M12 15V3'],
  undo: ['M3 7v6h6', 'M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13'],
} as const;

export function Ico({ d, className = 'size-5' }: { d: readonly string[]; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className}>
      {d.map(p => <path key={p} d={p} />)}
    </svg>
  );
}

export function StatCard({ icon, value, label, accent = false }: { icon: readonly string[]; value: number; label: string; accent?: boolean }) {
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

export function PageHero({ eyebrow, title, text, children }: { eyebrow: string; title: string; text: string; children: ReactNode }) {
  return (
    <header className="relative isolate mb-6 overflow-hidden rounded-3xl px-5 py-5 text-white shadow-[0_20px_55px_-28px_rgba(0,55,40,0.65)] sm:px-7">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 bg-gradient-to-br from-[#003b2e] via-[#075b45] to-[#087557]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-40 -z-10 size-[400px] rounded-full border border-white/[0.08] shadow-[0_0_0_35px_rgba(255,255,255,0.025),0_0_0_75px_rgba(255,255,255,0.02)]" />
      <div className="relative">
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-gold" />
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#f6d47c]">{eyebrow}</p>
        </div>
        <h3 className="mt-2 font-display text-2xl font-extrabold leading-[1.1] tracking-tight sm:text-3xl">{title}</h3>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/80">{text}</p>
        <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">{children}</div>
      </div>
    </header>
  );
}

export function SearchBox({ value, onChange, placeholder, className = '' }: {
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

export function Segmented<T extends string>({ value, onChange, options, label }: {
  value: T; onChange: (v: T) => void; options: { value: T; label: string }[]; label: string;
}) {
  return (
    <div role="group" aria-label={label} className="inline-flex max-w-full flex-wrap rounded-xl border border-line bg-white p-1 shadow-sm">
      {options.map(o => (
        <button key={o.value} type="button" aria-pressed={value === o.value} onClick={() => onChange(o.value)}
          className={`cursor-pointer rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${value === o.value ? 'bg-forest text-white shadow-sm' : 'text-muted hover:bg-mint hover:text-forest'}`}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Empty({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-line bg-white/70 px-5 py-14 text-center">
      <span className="mb-3 grid size-12 place-items-center rounded-2xl bg-mint text-forest"><Ico d={I.doc} className="size-6" /></span>
      <div className="max-w-sm text-sm leading-relaxed text-muted">{children}</div>
    </div>
  );
}

const initials = (n: string) => n.split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();

export function Person({ label, name, sub }: { label: string; name: string; sub: string }) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#e3f4eb] to-[#c5e6d5] font-display text-sm font-extrabold text-forest ring-2 ring-white">
        {initials(name) || '?'}
      </span>
      <div className="min-w-0">
        <span className="block text-[11px] font-bold uppercase tracking-wider text-muted">{label}</span>
        <strong className="block break-words text-[15px] leading-snug">{name || '—'}</strong>
        <small className="block break-words text-xs text-muted">{sub}</small>
      </div>
    </div>
  );
<<<<<<< HEAD
}

export type ToastData = { row: number; text: string; undo: boolean; ok?: boolean };

export function UndoToast({ toast, onUndo, onClose }: { toast: ToastData | null; onUndo: () => void; onClose: () => void }) {
  if (!toast) return null;
  return (
    <div role="status" aria-live="polite"
      className="fixed bottom-20 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 items-center gap-3 rounded-2xl bg-deep px-4 py-3 text-sm text-white shadow-2xl lg:bottom-4">
      <Ico d={toast.undo || toast.ok ? I.check : I.alert} className="size-5 shrink-0 text-gold" />
      <span className="min-w-0 flex-1 break-words">{toast.text}</span>
      {toast.undo && (
        <button type="button" onClick={onUndo}
          className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 font-semibold transition hover:bg-white/20">
          <Ico d={I.undo} className="size-4" /> Urungkan
        </button>
      )}
      <button type="button" aria-label="Tutup" onClick={onClose} className="shrink-0 cursor-pointer text-white/70 hover:text-white">
        <Ico d={I.close} className="size-4" />
      </button>
    </div>
  );
=======
>>>>>>> b8cf776d943520019cc21632ea524f8b7b5203be
}