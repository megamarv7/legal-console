import { useState, type FormEvent } from 'react';
import { call, msg } from './api';
import type { Session } from './types';
import { btnPrimary, errorBox, field } from './ui';
import loginLogo from '../assets/zinus-bg putih.jpeg';
import hyundaiLogo from '../assets/hyundai-department.png';

export default function Login({ onLogin }: { onLogin: (s: Session) => void }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const { token, user } = await call<Session>('login', { username, password });
      onLogin({ token, user });
    } catch (err) {
      setError(msg(err));
      setBusy(false);
    }
  }

  return (
    <div className="grid min-h-screen bg-[#f6f8f7] lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)]">
      {/* Left Brand & Governance Showcase */}
      <aside className="relative isolate flex flex-col justify-between gap-8 overflow-hidden bg-gradient-to-br from-deep via-deep to-forest p-6 text-white sm:p-10 lg:min-h-screen lg:p-14">
        {/* Ambient Glow & Subtle Architectural Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_80%_70%_at_70%_20%,#000_40%,transparent_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 -z-10 size-[28rem] rounded-full bg-gold/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-20 -z-10 size-[24rem] rounded-full bg-white/5 blur-2xl"
        />

        {/* Top Event Pill */}
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-[#e2efe9] backdrop-blur-md">
            <span className="size-2 rounded-full bg-gold shadow-[0_0_8px_rgba(234,179,8,0.8)]" />
            UNSUNG HEROES 2026
          </span>
        </div>

        {/* Center Editorial Headline & Trust Pillars */}
        <div className="my-auto max-w-xl py-2 lg:py-8">
          <h1 className="font-display text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl lg:text-[2.85rem]">
            Setiap suara diperiksa.
            <span className="mt-1 block text-[#c7ded5]">Setiap keputusan tercatat.</span>
          </h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#b8d0c7] sm:text-base">
            Legal Console untuk proses validasi dan nominasi yang transparan, akurat, dan terpercaya.
          </p>

          {/* Compact Trust Indicators (Hidden on small mobile to keep form above the fold) */}
          <div className="mt-8 hidden grid-cols-2 gap-3 sm:grid">
            <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-gold">Audit Trail</p>
              <p className="mt-1 text-xs leading-relaxed text-[#d4e5de]">
                Seluruh aktivitas verifikasi tercatat secara kronologis dan terstruktur.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-gold">Otorisasi Ketat</p>
              <p className="mt-1 text-xs leading-relaxed text-[#d4e5de]">
                Akses terbatas khusus personel Legal &amp; komite pengawas internal.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Metadata Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 text-xs font-medium text-[#b8d0c7]/80">
          <span>The One Team Champion · Period II</span>
          <span className="text-white/60">Internal Governance Portal</span>
        </div>
      </aside>

      {/* Right Authentication Workspace */}
      <main className="flex flex-col items-center justify-center px-5 py-8 sm:px-8 lg:px-12">
        <div className="w-full max-w-[27rem]">
          {/* Unified Co-Branding Header */}
          <div className="mb-6 flex items-center justify-center">
            <div className="inline-flex items-center gap-3.5 rounded-2xl border border-line/80 bg-white px-4 py-2.5 shadow-sm shadow-forest/5 sm:gap-4 sm:px-5">
              <div className="grid size-11 shrink-0 place-items-center overflow-hidden rounded-xl bg-white p-0.5">
                <img src={loginLogo} alt="Zinus" className="size-full object-contain" />
              </div>
              <span aria-hidden="true" className="h-7 w-px bg-line" />
              <div className="w-36 sm:w-44">
                <img
                  src={hyundaiLogo}
                  alt="Hyundai Department Store"
                  className="block h-auto w-full object-contain"
                />
              </div>
            </div>
          </div>

          {/* Elevated Login Card */}
          <form
            onSubmit={submit}
            className="grid gap-5 rounded-3xl border border-line/80 bg-white p-6 shadow-[0_20px_50px_-15px_rgba(16,42,33,0.08)] sm:p-9"
          >
            <div>
              <div className="mb-2 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-forest">
                <span>Zinus Indonesia</span>
              </div>
              <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                Masuk Legal Console
              </h2>
              <p className="mt-1.5 text-sm text-muted">
                Silakan masuk menggunakan kredensial internal tim Legal Anda.
              </p>
            </div>

            <div className="grid gap-4">
              {/* Username Field */}
              <div className="grid gap-1.5">
                <label htmlFor="login-username" className="text-sm font-medium">
                  Username
                </label>
                <div className="relative">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-muted/70"
                  >
                    <svg className="size-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  </span>
                  <input
                    id="login-username"
                    className={`${field} !pl-10 transition-colors`}
                    placeholder="Masukkan username"
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    autoComplete="username"
                    autoFocus
                    required
                  />
                </div>
              </div>

              {/* Password Field with Visibility Toggle */}
              <div className="grid gap-1.5">
                <label htmlFor="login-password" className="text-sm font-medium">
                  Password
                </label>
                <div className="relative">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-muted/70"
                  >
                    <svg className="size-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                  </span>
                  <input
                    id="login-password"
                    className={`${field} !pl-10 !pr-11 transition-colors`}
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    autoComplete="current-password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(prev => !prev)}
                    aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
                    className="absolute inset-y-0 right-2.5 flex items-center rounded-lg px-1.5 text-muted/75 transition-colors hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/30"
                  >
                    {showPassword ? (
                      <svg className="size-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                        <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
                        <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
                        <line x1="2" x2="22" y1="2" y2="22" />
                      </svg>
                    ) : (
                      <svg className="size-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {error && (
              <div className={`${errorBox} flex items-start gap-2.5`} role="alert">
                <svg
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" x2="12" y1="8" y2="12" />
                  <line x1="12" x2="12.01" y1="16" y2="16" />
                </svg>
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              className={`${btnPrimary} mt-1 inline-flex w-full items-center justify-center gap-2 !py-3 transition-all duration-200 active:scale-[0.99]`}
              disabled={busy}
            >
              {busy ? (
                <>
                  <svg className="size-4 animate-spin" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
                    <path className="opacity-90" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                  </svg>
                  <span>Memeriksa…</span>
                </>
              ) : (
                <>
                  <span>Masuk ke Console</span>
                  <svg aria-hidden="true" className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </>
              )}
            </button>

            <div className="flex items-center justify-center gap-1.5 border-t border-line/60 pt-4 text-center text-xs text-muted">
              <svg aria-hidden="true" className="size-3.5 text-forest" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
                <path d="m9 12 2 2 4-4" />
              </svg>
              <span>Akses ini hanya untuk pengguna yang berwenang.</span>
            </div>
          </form>

          <p className="mt-5 text-center text-xs text-muted/80">
            © {new Date().getFullYear()} Zinus Indonesia
          </p>
        </div>
      </main>
    </div>
  );
}