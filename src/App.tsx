import { useCallback, useEffect, useState } from 'react';
import { ApiError, call, msg } from './api';
import type { DashboardData, Decision, Session } from './types';
import Login from './Login';
import Ranking from './Ranking';
import Review from './Review';
import Responses from './Responses';
import { btn, errorBox } from './ui';
import sidebarLogo from '../assets/zinus-tulisan-putih.webp';
import profileLogo from '../assets/zinus-putih.webp';

type View = 'ranking' | 'review' | 'responses';
const NAV: [View, string][] = [['ranking', 'Peringkat'], ['review', 'Review Legal'], ['responses', 'Semua Respons']];
const KEY = 'uh-legal-session';

export default function App() {
  const [session, setSession] = useState<Session | null>(() => JSON.parse(sessionStorage.getItem(KEY) || 'null'));
  const [view, setView] = useState<View>('ranking');
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const logout = useCallback(() => {
    if (session) call('logout', {}, session.token).catch(() => {});
    sessionStorage.removeItem(KEY); setSession(null); setData(null);
  }, [session]);

  const load = useCallback(async () => {
    if (!session) return;
    setLoading(true); setError('');
    try { setData((await call<{ data: DashboardData }>('data', {}, session.token)).data); }
    catch (e) { if (e instanceof ApiError && e.code === 'AUTH') logout(); else setError(msg(e)); }
    finally { setLoading(false); }
  }, [session, logout]);

  useEffect(() => { load(); }, [load]);

  async function review(row: number, decision: Decision, note: string) {
    if (!session) return;
    try { setData((await call<{ data: DashboardData }>('review', { row, decision, note }, session.token)).data); }
    catch (e) { if (e instanceof ApiError && e.code === 'AUTH') logout(); throw e; }
  }

  if (!session) {
    return <Login onLogin={s => { sessionStorage.setItem(KEY, JSON.stringify(s)); setSession(s); }} />;
  }

  const pending = data ? data.rows.filter(r => r.status === 'PERLU REVIEW' && !r.decision).length : 0;

  return (
    <div className="grid min-h-screen lg:grid-cols-[250px_minmax(0,1fr)]">
      <aside className="flex flex-wrap items-center gap-2.5 bg-gradient-to-br from-deep to-forest p-3 text-white lg:sticky lg:top-0 lg:h-screen lg:flex-col lg:items-stretch lg:gap-7 lg:border-r lg:border-white/10 lg:px-5 lg:py-6 lg:shadow-xl">
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-5 text-center shadow-inner">
          <img src={sidebarLogo} alt="Zinus" className="h-8 w-auto shrink-0 object-contain" />
          <div><b className="block font-display text-base font-extrabold">Unsung Heroes</b><small className="text-xs text-[#9fc2b6]">Legal Console</small></div>
        </div>
        <nav className="order-3 flex w-full gap-1.5 overflow-x-auto lg:order-none lg:grid lg:gap-2">
          {NAV.map(([id, label]) => (
            <button key={id} onClick={() => setView(id)}
              className={`flex min-w-max cursor-pointer items-center justify-between gap-2 whitespace-nowrap rounded-xl border px-3.5 py-3 text-left transition-colors ${
                view === id ? 'border-white/10 bg-white/10 font-semibold text-white shadow-sm' : 'border-transparent text-white/70 hover:bg-white/5 hover:text-white'}`}>
              {label}
              {id === 'review' && pending > 0 && <em className="rounded-full bg-gold px-2.5 text-xs font-bold not-italic text-deep">{pending}</em>}
            </button>
          ))}
        </nav>
        <div className="order-4 grid w-full gap-3 lg:order-none lg:mt-auto">
          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-3.5 py-3">
            <div className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-full border border-white/15 bg-white/10 p-1">
              <img src={profileLogo} alt="Profil Zinus" className="size-full object-contain" />
            </div>
            <div className="min-w-0">
              <small className="block text-xs text-[#9fc2b6]">Profil</small>
              <b className="block truncate text-sm font-semibold text-white">{session.user}</b>
            </div>
          </div>
          <button onClick={logout} className="flex w-full cursor-pointer items-center gap-2 rounded-xl border border-white/10 px-3.5 py-2.5 text-left text-white/75 transition hover:bg-white/10 hover:text-white">
            <svg aria-hidden="true" className="size-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 17l5-5m0 0l-5-5m5 5H3m9-9h6a2 2 0 012 2v14a2 2 0 01-2 2h-6" />
            </svg>
            Keluar
          </button>
        </div>
      </aside>
      <main className="mx-auto min-w-0 w-full max-w-[1600px] px-4 pb-8 pt-5 sm:px-6 sm:pb-10 lg:px-8 lg:pb-14 lg:pt-7 xl:px-10">
        <header className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.18em] text-muted">Legal Console</p>
            <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">{NAV.find(n => n[0] === view)![1]}</h2>
          </div>
          <div className="flex flex-wrap items-center gap-2 sm:justify-end sm:gap-3">
            {data && <small className="rounded-full border border-line bg-white/80 px-3 py-1.5 text-xs text-muted">Diperbarui {data.updatedAt} WIB</small>}
            <button className={btn} onClick={load} disabled={loading}>{loading ? 'Memuat…' : 'Muat ulang'}</button>
          </div>
        </header>
        {error && <p className={errorBox} role="alert">{error}</p>}
        {!data && !error && <p className="py-10 text-center text-muted">Memuat data…</p>}
        {data && view === 'ranking' && <Ranking data={data} />}
        {data && view === 'review' && <Review data={data} onReview={review} />}
        {data && view === 'responses' && <Responses data={data} />}
      </main>
    </div>
  );
}
