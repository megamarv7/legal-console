import { useState, type FormEvent } from 'react';
import { call, msg } from './api';
import type { Session } from './types';
import { btnPrimary, errorBox, field } from './ui';
import loginLogo from '../assets/zinus-bg putih.jpeg';
import hyundaiLogo from '../assets/hyundai-department.png';

export default function Login({ onLogin }: { onLogin: (s: Session) => void }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true); setError('');
    try {
      const { token, user } = await call<Session>('login', { username, password });
      onLogin({ token, user });
    } catch (err) {
      setError(msg(err)); setBusy(false);
    }
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      <aside
        className="relative isolate flex min-h-72 flex-col justify-end gap-5 overflow-hidden bg-gradient-to-br from-deep via-deep to-forest p-6 text-white sm:min-h-80 sm:p-8 lg:min-h-screen lg:p-14"
      >
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-32 -z-10 size-[30rem] rounded-full border border-white/10" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-8 -top-16 -z-10 size-[20rem] rounded-full border border-white/10" />
        <div className="max-w-2xl">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-[#d9e9e2]">
            <span className="size-1.5 rounded-full bg-gold" />
            UNSUNG HEROES 2026
          </span>
          <h1 className="font-display text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
            Setiap suara diperiksa.<br />Setiap keputusan tercatat.
          </h1>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#b8d0c7] sm:text-base">
            Legal Console untuk proses nominasi yang transparan dan terpercaya.
          </p>
        </div>
        <p className="text-xs font-medium text-[#b8d0c7]/80">The One Team Champion · Period II</p>
      </aside>
      <main className="flex flex-col items-center justify-center gap-6 p-5 sm:gap-8 sm:p-8 lg:p-12">
        <div className="flex w-full max-w-md flex-col items-center gap-3">
          <div className="flex w-full flex-wrap items-center justify-center gap-3 sm:flex-nowrap sm:gap-4">
            <div className="grid size-20 shrink-0 place-items-center overflow-hidden rounded-2xl bg-white p-1.5 shadow-md shadow-forest/10">
              <img src={loginLogo} alt="Zinus" className="size-full object-contain" />
            </div>
            <span aria-hidden="true" className="h-10 w-px bg-line" />
            <div className="w-[min(15rem,calc(100vw-7rem))] rounded-xl border border-line bg-white p-2 shadow-md shadow-forest/10">
              <img src={hyundaiLogo} alt="Hyundai Department Store" className="block h-auto w-full object-contain" />
            </div>
          </div>
        </div>
        <form onSubmit={submit} className="grid w-full max-w-md gap-4 rounded-3xl border border-line bg-white p-6 shadow-xl shadow-forest/5 sm:gap-5 sm:p-9">
          <div className="mb-1">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-forest">Zinus Indonesia</p>
            <h2 className="font-display text-3xl font-extrabold tracking-tight">Masuk Legal Console</h2>
          </div>
          <p className="text-sm text-muted">Portal internal untuk tim Legal Zinus Indonesia.</p>
          <label className="grid gap-1.5 text-sm font-medium">Username
            <input className={field} value={username} onChange={e => setUsername(e.target.value)} autoComplete="username" autoFocus required />
          </label>
          <label className="grid gap-1.5 text-sm font-medium">Password
            <input className={field} type="password" value={password} onChange={e => setPassword(e.target.value)} autoComplete="current-password" required />
          </label>
          {error && <p className={errorBox} role="alert">{error}</p>}
          <button className={`${btnPrimary} mt-1 w-full py-3`} disabled={busy}>{busy ? 'Memeriksa…' : 'Masuk ke Console'}</button>
          <p className="text-center text-xs text-muted">Akses ini hanya untuk pengguna yang berwenang.</p>
        </form>
      </main>
    </div>
  );
}
