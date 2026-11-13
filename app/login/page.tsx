"use client";

import { useState } from "react";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const [emailError, setEmailError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: "ok" | "error" } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    const isPasswordValid = password.length >= 6;

    setEmailError(!isEmailValid);
    setPasswordError(!isPasswordValid);

    if (!isEmailValid || !isPasswordValid) return;

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setMessage({
        text: "Sugeng Rawuh! Validasi akun berhasil. Anda dapat menghubungkannya ke sistem autentikasi backend.",
        type: "ok",
      });
    }, 900);
  };

  return (
    <div className="min-h-screen bg-white text-[#1c1917] font-sans antialiased selection:bg-[#c5a059] selection:text-white">
      <main className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] min-h-screen">
        {/* Left Side: Batik Heritage Art Panel */}
        <aside
          className="relative text-white flex flex-col justify-between p-8 sm:p-12 lg:p-14 overflow-hidden bg-cover bg-center"
          style={{
            background:
              "linear-gradient(160deg, rgba(20,8,4,0.78), rgba(20,8,4,0.92)), url('/images/membatik.jpg') center/cover, #2a1209",
          }}
        >
          {/* Gold Decorative Inner Border */}
          <div className="absolute inset-4 sm:inset-6 border border-[#c5a059]/35 pointer-events-none" />

          {/* Top Brand Logo */}
          <Link href="/" className="flex items-center gap-3 relative z-10 w-max group">
            <span className="w-11 h-11 rounded-full bg-[#0c0a09] border border-[#c5a059]/50 grid place-items-center text-[#c5a059] text-base group-hover:scale-105 transition-transform">
              ✦
            </span>
            <div>
              <b className="font-serif text-lg tracking-wider block text-white">
                LAWEYAN
              </b>
              <small className="text-[10px] tracking-[0.28em] uppercase text-[#d6d3d1] font-medium block">
                Batik Heritage
              </small>
            </div>
          </Link>

          {/* Center Quote */}
          <div className="relative z-10 max-w-md my-12 lg:my-0">
            <p className="text-[11px] tracking-[0.32em] uppercase text-[#c5a059] font-semibold">
              Portal Pengelola
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl leading-tight my-4 sm:my-5 tracking-tight text-white">
              Merawat warisan, <em className="italic text-[#e8d3a3]">satu helai kain</em> pada satu waktu.
            </h2>
            <p className="text-sm leading-relaxed text-[#d6d3d1] font-light hidden sm:block">
              Masuk untuk mengelola gerai, kegiatan edukasi, dan informasi wisata Kampoeng Batik Laweyan, kawasan cagar budaya di jantung Kota Solo.
            </p>
          </div>

          {/* Bottom Footnote */}
          <div className="relative z-10 text-[11px] tracking-[0.2em] uppercase text-[#a8a29e]">
            Kecamatan Laweyan · Surakarta
          </div>
        </aside>

        {/* Right Side: Login Form Panel */}
        <section className="flex items-center justify-center p-6 sm:p-12 lg:p-14 bg-white">
          <div className="w-full max-w-md">
            <p className="text-[11px] tracking-[0.32em] uppercase text-[#c5a059] font-semibold">
              Sugeng Rawuh
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl tracking-tight text-[#1c1917] mt-2 mb-2 font-bold">
              Masuk ke akun Anda
            </h1>
            <div className="w-14 h-0.5 bg-gradient-to-r from-[#c5a059] to-transparent my-4" />
            <p className="text-sm text-[#57534e] font-light">
              Gunakan email dan kata sandi yang terdaftar untuk melanjutkan.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
              {/* Email Input */}
              <div>
                <label className="block">
                  <span className="block text-[11px] tracking-[0.18em] uppercase font-medium text-[#78716c] mb-2">
                    Email
                  </span>
                  <div className="relative">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (emailError) setEmailError(false);
                      }}
                      autoComplete="email"
                      placeholder="nama@email.com"
                      className={`w-full bg-[#faf9f7] text-[#1c1917] border ${
                        emailError ? "border-red-600 focus:border-red-600" : "border-[#e7e5e4] focus:border-[#c5a059]"
                      } rounded-sm px-4 py-3.5 text-sm outline-none transition-colors focus:ring-2 focus:ring-[#c5a059]/15`}
                    />
                  </div>
                </label>
                {emailError && (
                  <p className="text-xs text-red-600 mt-1.5">
                    Masukkan alamat email yang valid.
                  </p>
                )}
              </div>

              {/* Password Input */}
              <div>
                <label className="block">
                  <span className="block text-[11px] tracking-[0.18em] uppercase font-medium text-[#78716c] mb-2">
                    Kata Sandi
                  </span>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (passwordError) setPasswordError(false);
                      }}
                      autoComplete="current-password"
                      placeholder="Minimal 6 karakter"
                      className={`w-full bg-[#faf9f7] text-[#1c1917] border ${
                        passwordError ? "border-red-600 focus:border-red-600" : "border-[#e7e5e4] focus:border-[#c5a059]"
                      } rounded-sm px-4 py-3.5 pr-20 text-sm outline-none transition-colors focus:ring-2 focus:ring-[#c5a059]/15`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] tracking-wider uppercase font-semibold text-[#78716c] hover:text-[#1c1917] px-2 py-1 transition-colors"
                    >
                      {showPassword ? "Sembunyi" : "Lihat"}
                    </button>
                  </div>
                </label>
                {passwordError && (
                  <p className="text-xs text-red-600 mt-1.5">
                    Kata sandi minimal 6 karakter.
                  </p>
                )}
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex justify-between items-center gap-4 text-xs text-[#57534e]">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="accent-[#8b5a2b] w-4 h-4 rounded cursor-pointer"
                  />
                  <span>Ingat saya</span>
                </label>
                <a
                  href="#lupa"
                  onClick={(e) => {
                    e.preventDefault();
                    alert("Fitur reset kata sandi akan segera tersedia.");
                  }}
                  className="text-[#8b5a2b] hover:text-[#c5a059] font-medium transition-colors"
                >
                  Lupa kata sandi?
                </a>
              </div>

              {/* Status Message */}
              {message && (
                <div
                  className={`text-xs p-3.5 border-l-2 bg-[#faf9f7] ${
                    message.type === "ok"
                      ? "text-emerald-700 border-emerald-600"
                      : "text-red-700 border-red-600"
                  }`}
                  role="status"
                >
                  {message.text}
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-[#1c1917] hover:bg-[#c5a059] text-[#f6efe2] hover:text-white font-medium text-[11px] tracking-[0.28em] uppercase py-4 rounded-sm transition-all duration-300 shadow-lg disabled:opacity-70 disabled:cursor-not-allowed hover:-translate-y-0.5"
              >
                {isLoading ? "Memproses…" : "Masuk"}
              </button>

              {/* Separator */}
              <div className="flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase text-[#78716c] my-4">
                <span className="flex-1 h-px bg-[#e7e5e4]" />
                <span>atau</span>
                <span className="flex-1 h-px bg-[#e7e5e4]" />
              </div>

              {/* Google Button */}
              <button
                type="button"
                onClick={() => alert("Autentikasi Google akan segera terhubung.")}
                className="w-full flex items-center justify-center gap-3 bg-transparent hover:border-[#c5a059] border border-[#e7e5e4] text-[#1c1917] py-3.5 px-4 rounded-sm text-xs font-normal transition-colors"
              >
                <svg width="16" height="16" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.6 12.2c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 0 1-2.2 3.3v2.7h3.5c2.1-1.9 3.4-4.7 3.4-8z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c3 0 5.4-1 7.2-2.7l-3.5-2.7c-1 .7-2.2 1-3.7 1-2.8 0-5.2-1.9-6-4.5H2.4v2.8A11 11 0 0 0 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M6 14.1a6.6 6.6 0 0 1 0-4.2V7.1H2.4a11 11 0 0 0 0 9.8L6 14.1z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.1-3.1A11 11 0 0 0 2.4 7.1L6 9.9c.8-2.6 3.2-4.5 6-4.5z"
                  />
                </svg>
                <span>Lanjutkan dengan Google</span>
              </button>
            </form>

            <p className="text-center text-xs text-[#57534e] mt-8">
              Belum punya akun?{" "}
              <a
                href="#daftar"
                onClick={(e) => {
                  e.preventDefault();
                  alert("Pendaftaran akun mitra gerai baru akan segera dibuka.");
                }}
                className="text-[#8b5a2b] hover:text-[#c5a059] font-medium transition-colors"
              >
                Daftar sekarang
              </a>
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

