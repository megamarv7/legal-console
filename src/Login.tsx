<<<<<<< HEAD
import { useState, type FormEvent } from "react";
import { call, msg } from "./api";
import type { Session } from "./types";

import loginLogo from "../assets/zinus-bg putih.jpeg";
import loginLogoWhite from "../assets/zinus-tulisan-putih.webp";
import hyundaiLogo from "../assets/hyundai-department.png";
import loginHeroBg from "../assets/login-hero-bg.png";

const ico = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

// text-base di HP: iOS Safari memperbesar halaman otomatis jika font input < 16px.
const inputCls =
  "h-[54px] w-full rounded-xl border border-[#dce5e0] bg-white text-base text-[#203532] outline-none transition-all duration-200 placeholder:text-[#9ba8a3] hover:border-[#9dbdb0] focus:border-[#00825e] focus:ring-4 focus:ring-[#00825e]/10 sm:text-sm";

export default function Login({ onLogin }: { onLogin: (s: Session) => void }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
=======

import { useState, type FormEvent } from 'react';
import { call, msg } from './api';
import type { Session } from './types';

import loginLogo from '../assets/zinus-bg putih.jpeg';
import loginLogoWhite from '../assets/zinus-tulisan-putih.webp';
import hyundaiLogo from '../assets/hyundai-department.png';
import loginHeroBg from '../assets/login-hero-bg.png';

const ico = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

const inputCls =
  'h-[54px] w-full rounded-xl border border-[#dce5e0] bg-white text-sm text-[#203532] outline-none transition-all duration-200 placeholder:text-[#9ba8a3] hover:border-[#9dbdb0] focus:border-[#00825e] focus:ring-4 focus:ring-[#00825e]/10';

/* =========================================================
   LOGIN COMPONENT
========================================================= */

export default function Login({
  onLogin,
}: {
  onLogin: (s: Session) => void;
}) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
>>>>>>> b8cf776d943520019cc21632ea524f8b7b5203be
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
<<<<<<< HEAD
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      const { token, user } = await call<Session>("login", { username, password });
=======

    if (busy) return;

    setBusy(true);
    setError('');

    try {
      const { token, user } = await call<Session>('login', {
        username,
        password,
      });

>>>>>>> b8cf776d943520019cc21632ea524f8b7b5203be
      onLogin({ token, user });
    } catch (err) {
      setError(msg(err));
      setBusy(false);
    }
  }

  return (
<<<<<<< HEAD
    // HP dan tablet: susunan vertikal (banner ringkas di atas, form di bawah seperti sheet).
    // Desktop (lg ke atas): dua kolom 58/42 satu layar penuh.
    <div className="grid min-h-dvh bg-[#004c3b] max-lg:grid-rows-[auto_1fr] lg:h-screen lg:min-h-[720px] lg:grid-cols-[58%_42%] lg:overflow-hidden">
      {/* ===================== PANEL KIRI: BRANDING ===================== */}
      <aside className="relative isolate flex min-h-[290px] flex-col justify-between overflow-hidden bg-[#004c3b] p-5 text-white max-lg:pb-14 sm:min-h-[380px] sm:p-9 lg:h-full lg:min-h-0 lg:p-10 xl:p-12 2xl:p-14">
        <img src={loginHeroBg} alt="" aria-hidden="true" className="absolute inset-0 -z-30 h-full w-full object-cover object-[center_60%]" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 bg-gradient-to-br from-[#003d30]/80 via-[#004c3b]/35 to-[#003d30]/10" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-36 bg-gradient-to-t from-[#003d30]/65 to-transparent" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 -z-10 size-[28rem] rounded-full bg-[#ffc94d]/10 blur-3xl" />

        <div className="relative flex items-center justify-between gap-3">
          <img src={loginLogoWhite} alt="Zinus Indonesia" className="h-9 w-auto object-contain sm:h-12 xl:h-14" />
          <div className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/20 bg-[#004c3b]/40 px-3 py-2 text-[10px] font-bold tracking-wider text-white backdrop-blur-md sm:px-4 sm:text-xs">
            <span className="size-2 rounded-full bg-[#ffc14f] shadow-[0_0_10px_rgba(255,201,77,0.8)]" />
            UNSUNG HEROES 2026
          </div>
        </div>

        <div className="relative my-auto w-full max-w-[650px] py-6 sm:py-10 lg:py-6 xl:py-8">
          <div className="mb-5 hidden items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#e5f2ec] backdrop-blur-sm sm:inline-flex">
=======

    <div className="
      grid min-h-screen
      bg-[#004c3b]
      lg:h-screen lg:min-h-[720px]
      lg:grid-cols-[58%_42%]
      lg:overflow-hidden
    ">

      {/* =====================================================
          LEFT PANEL
          BRANDING + CORPORATE BACKGROUND
      ===================================================== */}

      <aside className="
        relative isolate flex min-h-[680px]
        flex-col justify-between overflow-hidden
        bg-[#004c3b] p-6 text-white
        sm:p-9
        lg:h-full lg:min-h-0 lg:p-10
        xl:p-12 2xl:p-14
      ">

        {/* Background Image */}
        <img
          src={loginHeroBg}
          alt=""
          aria-hidden="true"
          className="
            absolute inset-0 -z-30
            h-full w-full
            object-cover
            object-[center_60%]
          "
        />

        {/* Main Overlay */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute inset-0 -z-20
            bg-gradient-to-br
            from-[#003d30]/80
            via-[#004c3b]/35
            to-[#003d30]/10
          "
        />

        {/* Bottom Image Contrast */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute inset-x-0 bottom-0 -z-10
            h-36
            bg-gradient-to-t
            from-[#003d30]/65
            to-transparent
          "
        />

        {/* Ambient Lighting */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            -right-32 -top-32 -z-10
            size-[28rem] rounded-full
            bg-[#ffc94d]/10 blur-3xl
          "
        />

        {/* TOP BRANDING */}
        <div className="relative flex items-center justify-between gap-4">

          <img
            src={loginLogoWhite}
            alt="Zinus Indonesia"
            className="
              h-10 w-auto object-contain
              sm:h-12
              lg:h-12
              xl:h-14
            "
          />

          <div className="
            inline-flex shrink-0 items-center gap-2
            rounded-full border border-white/20
            bg-[#004c3b]/40 px-3 py-2
            text-[10px] font-bold tracking-wider
            text-white backdrop-blur-md
            sm:px-4 sm:text-xs
          ">
            <span className="
              size-2 rounded-full bg-[#ffc14f]
              shadow-[0_0_10px_rgba(255,201,77,0.8)]
            " />
            UNSUNG HEROES 2026
          </div>

        </div>


        {/* CENTER CONTENT */}
        <div className="
          relative my-auto
          w-full max-w-[650px]
          py-10
          lg:py-6
          xl:py-8
        ">

          {/* Section Label */}
          <div className="
            mb-5 inline-flex items-center gap-2
            rounded-full border border-white/20
            bg-white/10 px-3 py-1.5
            text-[10px] font-bold uppercase
            tracking-[0.18em] text-[#e5f2ec]
            backdrop-blur-sm
          ">
>>>>>>> b8cf776d943520019cc21632ea524f8b7b5203be
            <span className="size-1.5 rounded-full bg-[#ffc14f]" />
            Internal Governance Portal
          </div>

<<<<<<< HEAD
          <h1 className="font-display text-[1.65rem] font-extrabold leading-[1.12] tracking-tight text-white [text-shadow:0_2px_18px_rgba(0,40,30,0.35)] min-[400px]:text-3xl sm:text-4xl xl:text-[clamp(2.5rem,3.1vw,3.5rem)]">
            Setiap suara diperiksa.
            <span className="mt-1.5 block text-[#ffc94f]">Setiap keputusan tercatat.</span>
          </h1>

          <p className="mt-5 hidden max-w-[510px] text-sm leading-relaxed text-white/90 [text-shadow:0_1px_10px_rgba(0,40,30,0.3)] sm:block sm:text-base xl:text-lg">
            Legal Console untuk proses validasi dan nominasi yang transparan, akurat, dan terpercaya.
          </p>
        </div>

        <div className="relative hidden flex-wrap items-center gap-3 border-t border-white/25 pt-4 text-[10px] font-medium tracking-wide text-white/90 sm:flex sm:text-xs">
          <span className="whitespace-nowrap">The One Team Champion · Q4</span>
          <span className="hidden h-px flex-1 bg-white/40 sm:block" />
          <span className="whitespace-nowrap">Internal Governance Portal</span>
        </div>
      </aside>

      {/* ===================== PANEL KANAN: FORM LOGIN ===================== */}
      <main className="relative z-10 flex flex-col items-center justify-center overflow-hidden bg-[#f5faf7] px-4 pb-8 pt-8 max-lg:-mt-8 max-lg:rounded-t-[28px] sm:px-8 sm:pb-10 lg:h-full lg:rounded-l-[48px] lg:px-8 lg:py-6 xl:px-12">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_5%,#dcefe6,transparent_45%),radial-gradient(circle_at_10%_95%,#e3f3ec,transparent_40%)]" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-64 -right-64 size-[30rem] rounded-full border-[12px] border-[#f7c548]/65" />

        <div className="relative z-10 w-full max-w-[460px] sm:max-w-[500px] lg:max-w-[460px]">
          {/* Header co-branding */}
          <div className="mb-5 flex items-center justify-center sm:mb-7">
            <div className="inline-flex items-center gap-3 rounded-2xl border border-[#e5ebe7] bg-white px-4 py-2.5 shadow-[0_5px_20px_rgba(0,65,48,0.05)] sm:gap-5 sm:px-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center">
                <img src={loginLogo} alt="Zinus Indonesia" className="h-full w-full object-contain mix-blend-multiply" />
              </div>
              <span aria-hidden="true" className="h-9 w-px bg-[#dce5df]" />
              <div className="w-28 sm:w-40">
                <img src={hyundaiLogo} alt="Hyundai Department Store" className="block h-auto w-full object-contain" />
              </div>
            </div>
          </div>

          <form onSubmit={submit} className="grid gap-5 rounded-[26px] border border-[#e8eeea] bg-white p-5 shadow-[0_20px_55px_-20px_rgba(0,65,48,0.16)] sm:p-8 xl:p-9">
            <div>
              <div className="mb-2 inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#08765a]">
                <span>Zinus Indonesia</span>
                <span aria-hidden="true" className="h-px w-8 bg-[#a6cfc0]" />
              </div>
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#10241f] sm:text-3xl">Masuk Legal Console</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#687775]">Silakan masuk menggunakan kredensial internal tim Legal Anda.</p>
            </div>

            <div className="grid gap-2">
              <label htmlFor="login-username" className="text-sm font-semibold text-[#203532]">Username</label>
              <div className="relative">
                <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-[#08765a]">
                  <svg viewBox="0 0 24 24" {...ico} className="size-5" aria-hidden="true">
=======

          {/* Main Headline */}
          <h1 className="
            font-display
            text-3xl font-extrabold
            leading-[1.12] tracking-tight
            text-white
            [text-shadow:0_2px_18px_rgba(0,40,30,0.35)]
            sm:text-4xl
            xl:text-[clamp(2.5rem,3.1vw,3.5rem)]
          ">
            Setiap suara diperiksa.

            <span className="
              mt-1.5 block
              text-[#ffc94f]
            ">
              Setiap keputusan tercatat.
            </span>
          </h1>


          {/* Description */}
          <p className="
            mt-5 max-w-[510px]
            text-sm leading-relaxed
            text-white/90
            [text-shadow:0_1px_10px_rgba(0,40,30,0.3)]
            sm:text-base
            xl:text-lg
          ">
            Legal Console untuk proses validasi dan nominasi
            yang transparan, akurat, dan terpercaya.
          </p>


        </div>


        {/* BOTTOM FOOTER */}
        <div className="
          relative flex flex-wrap
          items-center gap-3
          border-t border-white/25
          pt-4
          text-[10px] font-medium
          tracking-wide text-white/90
          sm:text-xs
        ">

          <span className="whitespace-nowrap">
            The One Team Champion · Q4
          </span>

          <span className="
            hidden h-px flex-1
            bg-white/40 sm:block
          " />

          <span className="whitespace-nowrap">
            Internal Governance Portal
          </span>

        </div>

      </aside>


      {/* =====================================================
          RIGHT PANEL
          AUTHENTICATION WORKSPACE
      ===================================================== */}

      <main className="
        relative z-10
        flex min-h-[680px]
        flex-col items-center justify-center
        overflow-hidden
        bg-[#f5faf7]
        px-5 py-10
        sm:px-8
        lg:h-full lg:min-h-0
        lg:rounded-l-[48px]
        lg:px-8 lg:py-6
        xl:px-12
      ">

        {/* Background Decoration */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute inset-0
            bg-[radial-gradient(circle_at_85%_5%,#dcefe6,transparent_45%),radial-gradient(circle_at_10%_95%,#e3f3ec,transparent_40%)]
          "
        />

        {/* Decorative Gold Curve */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            -bottom-64 -right-64
            size-[30rem]
            rounded-full
            border-[12px] border-[#f7c548]/65
          "
        />

        <div className="
          relative z-10
          w-full max-w-[460px]
        ">


          {/* =================================================
              CO-BRANDING HEADER
          ================================================= */}

          <div className="
            mb-6 flex items-center justify-center
            sm:mb-7
          ">

            <div className="
              inline-flex items-center
              gap-3 rounded-2xl
              border border-[#e5ebe7]
              bg-white px-4 py-2.5
              shadow-[0_5px_20px_rgba(0,65,48,0.05)]
              sm:gap-5 sm:px-5
            ">

              {/* ZINUS LOGO */}
              <div className="
                flex h-10 w-10 shrink-0
                items-center justify-center
              ">
                <img
                  src={loginLogo}
                  alt="Zinus Indonesia"
                  className="
                    h-full w-full
                    object-contain
                    mix-blend-multiply
                  "
                />
              </div>


              {/* Divider */}
              <span
                aria-hidden="true"
                className="h-9 w-px bg-[#dce5df]"
              />


              {/* HYUNDAI LOGO */}
              <div className="w-32 sm:w-40">
                <img
                  src={hyundaiLogo}
                  alt="Hyundai Department Store"
                  className="
                    block h-auto w-full
                    object-contain
                  "
                />
              </div>

            </div>

          </div>


          {/* =================================================
              LOGIN FORM CARD
          ================================================= */}

          <form
            onSubmit={submit}
            className="
              grid gap-5
              rounded-[26px]
              border border-[#e8eeea]
              bg-white
              p-6
              shadow-[0_20px_55px_-20px_rgba(0,65,48,0.16)]
              sm:gap-5 sm:p-8
              xl:p-9
            "
          >

            {/* CARD HEADING */}
            <div>

              <div className="
                mb-2 inline-flex
                items-center gap-3
                text-[11px] font-bold
                uppercase tracking-[0.2em]
                text-[#08765a]
              ">
                <span>Zinus Indonesia</span>

                <span
                  aria-hidden="true"
                  className="h-px w-8 bg-[#a6cfc0]"
                />
              </div>

              <h2 className="
                font-display
                text-2xl font-extrabold
                tracking-tight text-[#10241f]
                sm:text-3xl
              ">
                Masuk Legal Console
              </h2>

              <p className="
                mt-2 text-sm
                leading-relaxed text-[#687775]
              ">
                Silakan masuk menggunakan kredensial
                internal tim Legal Anda.
              </p>

            </div>


            {/* =================================================
                USERNAME FIELD
            ================================================= */}

            <div className="grid gap-2">

              <label
                htmlFor="login-username"
                className="text-sm font-semibold text-[#203532]"
              >
                Username
              </label>

              <div className="relative">

                <span className="
                  pointer-events-none absolute
                  inset-y-0 left-4
                  flex items-center
                  text-[#08765a]
                ">
                  <svg
                    viewBox="0 0 24 24"
                    {...ico}
                    className="size-5"
                    aria-hidden="true"
                  >
>>>>>>> b8cf776d943520019cc21632ea524f8b7b5203be
                    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </span>
<<<<<<< HEAD
                <input id="login-username" type="text" className={`${inputCls} pl-12 pr-4`} placeholder="Masukkan username"
                  value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username"
                  autoCapitalize="none" autoCorrect="off" spellCheck={false} required />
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
                <input id="login-password" type={showPassword ? "text" : "password"} className={`${inputCls} pl-12 pr-14`} placeholder="Masukkan password"
                  value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" required />
                <button type="button" onClick={() => setShowPassword((p) => !p)}
                  aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
                  className="absolute inset-y-0 right-1 flex w-12 cursor-pointer items-center justify-center rounded-lg text-[#899792] transition-colors hover:text-[#006b50] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00825e]/30">
                  {showPassword ? (
                    <svg viewBox="0 0 24 24" {...ico} className="size-5" aria-hidden="true">
                      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" {...ico} className="size-5" aria-hidden="true">
=======

                <input
                  id="login-username"
                  type="text"
                  className={`${inputCls} pl-12 pr-4`}
                  placeholder="Masukkan username"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  autoComplete="username"
                  required
                />

              </div>

            </div>


            {/* =================================================
                PASSWORD FIELD
            ================================================= */}

            <div className="grid gap-2">

              <label
                htmlFor="login-password"
                className="text-sm font-semibold text-[#203532]"
              >
                Password
              </label>

              <div className="relative">

                <span className="
                  pointer-events-none absolute
                  inset-y-0 left-4
                  flex items-center
                  text-[#08765a]
                ">
                  <svg
                    viewBox="0 0 24 24"
                    {...ico}
                    className="size-5"
                    aria-hidden="true"
                  >
                    <rect
                      width="18"
                      height="11"
                      x="3"
                      y="11"
                      rx="2"
                    />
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


                {/* PASSWORD VISIBILITY */}
                <button
                  type="button"
                  onClick={() => setShowPassword(p => !p)}
                  aria-label={
                    showPassword
                      ? 'Sembunyikan password'
                      : 'Tampilkan password'
                  }
                  className="
                    absolute inset-y-0 right-3
                    flex cursor-pointer
                    items-center rounded-lg px-2
                    text-[#899792]
                    transition-colors
                    hover:text-[#006b50]
                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-[#00825e]/30
                  "
                >

                  {showPassword ? (

                    <svg
                      viewBox="0 0 24 24"
                      {...ico}
                      className="size-5"
                      aria-hidden="true"
                    >
                      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>

                  ) : (

                    <svg
                      viewBox="0 0 24 24"
                      {...ico}
                      className="size-5"
                      aria-hidden="true"
                    >
>>>>>>> b8cf776d943520019cc21632ea524f8b7b5203be
                      <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                      <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
                      <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
                      <line x1="2" x2="22" y1="2" y2="22" />
                    </svg>
<<<<<<< HEAD
                  )}
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-700" role="alert">
                <svg viewBox="0 0 24 24" {...ico} className="mt-0.5 size-4 shrink-0" aria-hidden="true">
=======

                  )}

                </button>

              </div>

            </div>


            {/* =================================================
                ERROR MESSAGE
            ================================================= */}

            {error && (

              <div
                className="
                  flex items-start gap-2.5
                  rounded-xl border border-red-200
                  bg-red-50 p-3.5
                  text-sm text-red-700
                "
                role="alert"
              >

                <svg
                  viewBox="0 0 24 24"
                  {...ico}
                  className="mt-0.5 size-4 shrink-0"
                  aria-hidden="true"
                >
>>>>>>> b8cf776d943520019cc21632ea524f8b7b5203be
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" x2="12" y1="8" y2="12" />
                  <line x1="12" x2="12.01" y1="16" y2="16" />
                </svg>
<<<<<<< HEAD
                <span>{error}</span>
              </div>
            )}

            <button type="submit" disabled={busy}
              className="mt-1 inline-flex h-[54px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#00513d] px-5 text-sm font-bold text-white shadow-[0_7px_18px_rgba(0,82,62,0.16)] transition-all duration-200 hover:bg-[#00634a] hover:shadow-lg active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60">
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
=======

                <span>{error}</span>

              </div>

            )}


            {/* =================================================
                LOGIN BUTTON
            ================================================= */}

            <button
              type="submit"
              disabled={busy}
              className="
                mt-1 inline-flex
                h-[54px] w-full
                cursor-pointer
                items-center justify-center gap-2
                rounded-xl
                bg-[#00513d]
                px-5
                text-sm font-bold text-white
                shadow-[0_7px_18px_rgba(0,82,62,0.16)]
                transition-all duration-200
                hover:bg-[#00634a]
                hover:shadow-lg
                active:scale-[0.99]
                disabled:cursor-not-allowed
                disabled:opacity-60
              "
            >

              {busy ? (

                <>
                  <svg
                    className="size-5 animate-spin"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="3"
                    />
                    <path
                      className="opacity-90"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                    />
                  </svg>

                  <span>Memeriksa...</span>
                </>

              ) : (

                <>
                  <span>Masuk ke Console</span>

                  <svg
                    viewBox="0 0 24 24"
                    {...ico}
                    strokeWidth={2}
                    className="size-5"
                    aria-hidden="true"
                  >
>>>>>>> b8cf776d943520019cc21632ea524f8b7b5203be
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </>
<<<<<<< HEAD
              )}
            </button>

            <div className="flex items-center gap-4 text-sm text-[#899792]" aria-hidden="true">
=======

              )}

            </button>


            {/* =================================================
                DIVIDER
            ================================================= */}

            <div
              className="
                flex items-center gap-4
                text-sm text-[#899792]
              "
              aria-hidden="true"
            >
>>>>>>> b8cf776d943520019cc21632ea524f8b7b5203be
              <span className="h-px flex-1 bg-[#e5ebe7]" />
              atau
              <span className="h-px flex-1 bg-[#e5ebe7]" />
            </div>

<<<<<<< HEAD
            <div className="flex items-center justify-center gap-2.5 rounded-xl bg-[#e8f4ee] px-3 py-3.5 text-center text-xs text-[#35564a] sm:text-sm">
              <svg viewBox="0 0 24 24" {...ico} strokeWidth={2} className="size-5 shrink-0 text-[#007354]" aria-hidden="true">
                <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
              <span>Akses ini hanya untuk pengguna yang berwenang.</span>
            </div>
          </form>

          <p className="mt-6 text-center text-xs text-[#87958f]">© {new Date().getFullYear()} Zinus Indonesia</p>
        </div>
      </main>
    </div>
  );
}
=======

            {/* =================================================
                SECURITY NOTICE
            ================================================= */}

            <div className="
              flex items-center justify-center gap-2.5
              rounded-xl
              bg-[#e8f4ee]
              px-3 py-3.5
              text-center text-xs
              text-[#35564a]
              sm:text-sm
            ">

              <svg
                viewBox="0 0 24 24"
                {...ico}
                strokeWidth={2}
                className="size-5 shrink-0 text-[#007354]"
                aria-hidden="true"
              >
                <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                <path d="m9 12 2 2 4-4" />
              </svg>

              <span>
                Akses ini hanya untuk pengguna yang berwenang.
              </span>

            </div>

          </form>


          {/* COPYRIGHT */}
          <p className="
            mt-6 text-center
            text-xs text-[#87958f]
          ">
            © {new Date().getFullYear()} Zinus Indonesia
          </p>

        </div>

      </main>

    </div>
  );
}
>>>>>>> b8cf776d943520019cc21632ea524f8b7b5203be
