import type { Row } from './types';

export const btn = 'cursor-pointer rounded-xl border border-line bg-white px-4 py-2.5 font-medium shadow-sm transition duration-200 hover:-translate-y-px hover:border-forest hover:shadow-md disabled:translate-y-0 disabled:cursor-default disabled:opacity-50';
export const btnPrimary = 'cursor-pointer rounded-xl border border-forest bg-forest px-4 py-2.5 font-semibold text-white shadow-sm transition duration-200 hover:-translate-y-px hover:bg-deep hover:shadow-md disabled:translate-y-0 disabled:cursor-default disabled:opacity-50';
export const btnDanger = 'cursor-pointer rounded-xl border border-red-200 bg-white px-4 py-2.5 font-medium text-red-700 shadow-sm transition duration-200 hover:border-red-300 hover:bg-red-50 disabled:cursor-default disabled:opacity-50';
export const field = 'w-full rounded-xl border border-line bg-white px-3.5 py-3 shadow-sm outline-none transition placeholder:text-muted/70 focus:border-forest focus:ring-4 focus:ring-forest/10';
export const errorBox = 'my-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700';

export const uniq = (xs: string[]) => [...new Set(xs.map(x => x.trim()).filter(Boolean))].sort((a, b) => a.localeCompare(b));
const FACTORIES = [
  { label: 'ZINUS DREAM', value: 'ZINUS DREAM INDONESIA' },
  { label: 'ZINUS GLOBAL', value: 'ZINUS GLOBAL INDONESIA' },
];

export const Select = ({ label, value, onChange, options }: {
  label: string; value: string; onChange: (v: string) => void; options: string[];
}) => (
  <select className={field} aria-label={label} value={value} onChange={e => onChange(e.target.value)}>
    <option value="">{label}: semua</option>
    {options.map(o => <option key={o} value={o}>{o}</option>)}
  </select>
);

export const FactoryButtons = ({ value, onChange, pendingCounts }: {
  value: string; onChange: (v: string) => void; pendingCounts?: Record<string, number>;
}) => (
  <div role="group" aria-label="Filter Factory" className="inline-flex max-w-full flex-wrap gap-1.5 rounded-xl border border-line bg-white p-1.5 shadow-sm">
    {FACTORIES.map(factory => {
      const active = value === factory.value;
      const count = pendingCounts?.[factory.value] ?? 0;
      return (
        <button
          key={factory.value}
          type="button"
          aria-pressed={active}
          aria-label={`${factory.label}${count > 0 ? `, ${count} respons menunggu review` : ''}`}
          onClick={() => onChange(factory.value)}
          className={`cursor-pointer rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
            active ? 'bg-forest text-white shadow-sm' : 'text-muted hover:bg-mint hover:text-forest'
          }`}
        >
          {factory.label}
          {count > 0 && <span className="ml-2 inline-flex min-w-5 items-center justify-center rounded-full bg-amber-300 px-1.5 py-0.5 text-xs font-bold leading-none text-amber-950">{count}</span>}
        </button>
      );
    })}
  </div>
);

const TONE: Record<string, string> = {
  VALID: 'bg-emerald-50 text-emerald-700',
  'PERLU REVIEW': 'bg-amber-100 text-amber-800',
  'DITOLAK LEGAL': 'bg-red-50 text-red-700',
  'SELF VOTING': 'bg-red-50 text-red-700',
  'TIDAK VALID': 'bg-red-50 text-red-700',
};
export const Badge = ({ status }: { status: string }) => (
  <span className={`whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold ${TONE[status] ?? 'bg-slate-100 text-slate-600'}`}>
    {status}
  </span>
);

export const Tags = ({ r }: { r: Pick<Row, 'category' | 'relationship'> }) => (
  <span className="flex flex-wrap items-center gap-1.5">
    <i className="rounded-full bg-mint px-2.5 py-0.5 text-xs not-italic text-forest">{r.category}</i>
    <i className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs not-italic text-amber-900">{r.relationship}</i>
  </span>
);

export const Nominator = ({ n }: { n: Row }) => (
  <div className="border-b border-line py-3 last:border-0">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <span className="break-words"><b>{n.voter}</b> <small className="text-xs text-muted">{n.voterDept}{n.voterFactory && ` · ${n.voterFactory}`}</small></span>
      <Tags r={n} />
    </div>
    <p className="mt-1.5 break-words whitespace-pre-wrap">{n.reason}</p>
  </div>
);