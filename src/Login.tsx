import { useState, type FormEvent, type ReactNode } from 'react';
import { call, msg } from './api';
import type { Session } from './types';

import loginLogo from '../assets/zinus-bg putih.jpeg';
import loginLogoWhite from '../assets/zinus-tulisan-putih.webp';
import hyundaiLogo from '../assets/hyundai-department.png';
import loginHeroBg from '../assets/login-hero-bg.png';

const ico = {
  fill: 'none', stroke: 'currentColor', strokeWidth: 1.8,
  strokeLinecap: 'round', strokeLinejoin: 'round',
} as const;

const inputCls =
  'h-[54px] w-full rounded-xl border border-[#dce5e0] bg-white text-sm text-[#203532] outline-none transition placeholder:text-[#9ba8a3] hover:border-[#9dbdb0] focus:border-[#00825e] focus:ring-4 focus:ring-[#00825e]/10';

const textShadow = '[text-shadow:0_2px_18px_rgba(0,50,38,0.35)]';

function Feature({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <div className="flex items-center gap-3.5 rounded-2xl border border-white/25 bg-white/10 p-4 backdrop-blur-md">
      <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#0a9a73] text-white shadow-lg shadow-black/10">
        <svg viewBox="0 0 24 24" {...ico} className="size-6" aria-hidden="true">{children}</svg>
      </span>
      <div>
        <h3 className="text-sm font-bold">{title}</h3>
        <p className="mt-0.5 text-xs leading-snug text-white/85">{text}</p>
      </div>
    </div>
  );
}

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
    <div className="grid min-h-screen bg-[#004c3b] lg:grid-cols-[1.3fr_1fr]">
      {/* ================= KIRI: BRANDING + ILUSTRASI ================= */}
      <aside className="relative isolate flex min-h-[680px] flex-col justify-between overflow-hidden bg-[#004c3b] p-6 text-white sm:p-10 lg:min-h-screen lg:p-14">
        <img
          src={loginHeroBg}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-bottom"
        />
        {/* Gradien tipis di atas dan bawah supaya teks tetap terbaca, ilustrasi tetap jelas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgba(0,61,48,0.6),transparent_55%,transparent_80%,rgba(0,61,48,0.55))]"
        />

        <div className="relative max-w-4xl">
          <img
            src={loginLogoWhite}
            alt="Zinus Indonesia"
            className="h-11 w-auto object-contain sm:h-14"
          />

          <h1 className={`mt-12 font-display text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-[length:clamp(2rem,3.1vw,3.5rem)] ${textShadow}`}>
            Setiap suara diperiksa.
            <span className="block text-[#ffc94d]">Setiap keputusan tercatat.</span>
          </h1>

          <p className={`mt-5 max-w-lg text-base leading-relaxed text-white/90 sm:text-lg ${textShadow}`}>
            Legal Console untuk proses validasi dan nominasi yang transparan, akurat, dan terpercaya.
          </p>

          <div className="mt-8 grid max-w-xl gap-3 sm:grid-cols-2">
            <Feature title="Audit Trail" text="Seluruh aktivitas terverifikasi secara kronologis.">
              <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
              <path d="m9 12 2 2 4-4" />
            </Feature>
            <Feature title="Otorisasi Ketat" text="Akses terbatas khusus personel Legal & Komite.">
              <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
              <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
              <path d="M7 21h10" />
              <path d="M12 3v18" />
              <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" />
            </Feature>
          </div>
        </div>

        <div className="relative flex items-center gap-4 text-xs font-medium text-white/90 sm:text-sm">
          <span className="whitespace-nowrap">The One Team Champion · Period 4</span>
          <span className="h-px flex-1 bg-white/45" aria-hidden="true" />
          <span className="whitespace-nowrap">Internal Governance Portal</span>
        </div>
      </aside>

      {/* ================= KANAN: FORM LOGIN ================= */}
      <main className="relative z-10 flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#f4faf7] px-5 py-10 sm:px-8 lg:rounded-l-[14%_50%] lg:px-12">
        {/* Dekorasi lengkung */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_5%,#dcefe6,transparent_45%),radial-gradient(circle_at_10%_95%,#e3f3ec,transparent_40%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-64 -right-64 size-[30rem] rounded-full border-[16px] border-[#f7c548]/80"
        />

        <div className="relative w-full max-w-[520px]">
          {/* Header co-branding */}
          <div className="mb-8 flex items-center justify-center gap-5">
            <img
              src={loginLogo}
              alt="Zinus Indonesia"
              className="h-12 w-auto object-contain mix-blend-multiply"
            />
            <span className="h-10 w-px bg-[#cfdcd5]" aria-hidden="true" />
            <img
              src={hyundaiLogo}
              alt="Hyundai Department Store"
              className="block h-auto w-32 object-contain mix-blend-multiply sm:w-40"
            />
          </div>

          <form
            onSubmit={submit}
            className="grid gap-5 rounded-[28px] border border-[#e8eeea] bg-white p-7 shadow-[0_20px_60px_-20px_rgba(0,65,48,0.18)] sm:p-9"
          >
            <div>
              <div className="mb-2 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-[#08765a]">
                <span>Zinus Indonesia</span>
                <span className="h-px w-8 bg-[#a6cfc0]" aria-hidden="true" />
              </div>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#10241f] sm:text-4xl">
                Masuk Legal Console
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#687775]">
                Silakan masuk menggunakan kredensial internal tim Legal Anda.
              </p>
            </div>

            <div className="grid gap-2">
              <label htmlFor="login-username" className="text-sm font-semibold text-[#203532]">Username</label>
              <div className="relative">
                <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-[#08765a]">
                  <svg viewBox="0 0 24 24" {...ico} className="size-5" aria-hidden="true">
                    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </span>
                <input
                  id="login-username"
                  type="text"
                  className={`${inputCls} pl-12 pr-4`}
                  placeholder="Masukkan username"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  autoComplete="username"
                  autoFocus
                  required
                />
              </div>
            </div>

            <div className="grid gap-2">
              <label htmlFor="login-password" className="text-sm font-semibold text-[#203532]">Password</label>
              <div className="relative">
                <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-[#08765a]">
                  <svg viewBox="0 0 24 24" {...ico} className="size-5" aria-hidden="true">
                    <rect width="18" height="11" x="3" y="11" rx="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </span>
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  className={`${inputCls} pl-12 pr-12`}
                  placeholder="Masukkan password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(p => !p)}
                  aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
                  className="absolute inset-y-0 right-3 flex cursor-pointer items-center rounded-lg px-2 text-[#899792] transition-colors hover:text-[#006b50] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00825e]/30"
                >
                  {showPassword ? (
                    <svg viewBox="0 0 24 24" {...ico} className="size-5" aria-hidden="true">
                      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" {...ico} className="size-5" aria-hidden="true">
                      <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                      <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
                      <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
                      <line x1="2" x2="22" y1="2" y2="22" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-700" role="alert">
                <svg viewBox="0 0 24 24" {...ico} className="mt-0.5 size-4 shrink-0" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" x2="12" y1="8" y2="12" />
                  <line x1="12" x2="12.01" y1="16" y2="16" />
                </svg>
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={busy}
              className="inline-flex h-[54px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#00513d] px-5 text-sm font-bold text-white shadow-[0_8px_20px_rgba(0,82,62,0.2)] transition duration-200 hover:bg-[#00634a] hover:shadow-lg active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {busy ? (
                <>
                  <svg className="size-5 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
                    <path className="opacity-90" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                  </svg>
                  <span>Memeriksa...</span>
                </>
              ) : (
                <>
                  <span>Masuk ke Console</span>
                  <svg viewBox="0 0 24 24" {...ico} strokeWidth={2} className="size-5" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </>
              )}
            </button>

            <div className="flex items-center gap-4 text-sm text-[#7b8a85]" aria-hidden="true">
              <span className="h-px flex-1 bg-[#e3e9e6]" />
              atau
              <span className="h-px flex-1 bg-[#e3e9e6]" />
            </div>

            <div className="flex items-center justify-center gap-2 rounded-xl bg-[#e8f4ee] px-4 py-3.5 text-center text-sm text-[#2f4a42]">
              <svg viewBox="0 0 24 24" {...ico} strokeWidth={2} className="size-5 shrink-0 text-[#007354]" aria-hidden="true">
                <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
              <span>Akses ini hanya untuk pengguna yang berwenang.</span>
            </div>
          </form>

          <p className="mt-7 text-center text-xs text-[#6f7f79]">
            © {new Date().getFullYear()} Zinus Indonesia
          </p>
        </div>
      </main>
    </div>
  );
}