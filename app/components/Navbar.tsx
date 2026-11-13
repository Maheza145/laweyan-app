import Link from "next/link";

interface NavbarProps {
  currentPath?: string;
}

export default function Navbar({ currentPath }: NavbarProps) {
  const navItems = [
    { href: "/", label: "Home" },
    { href: "/wisata", label: "Wisata" },
    { href: "/sejarah", label: "Sejarah" },
    { href: "/gerai", label: "Gerai & Edukasi" },
  ];

  return (
    <>
      {/* Header bar */}
      <header className="relative z-30 bg-white/95 border-b border-[#e7e5e4] backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-3.5 flex items-center justify-between gap-6">
          <Link href="/" className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-full bg-[#1c1917] border border-[#292524] grid place-items-center text-[#c5a059] text-base">
              ✦
            </span>
            <div>
              <b className="font-serif text-lg tracking-wider block leading-tight text-[#1c1917]">
                LAWEYAN
              </b>
              <small className="text-[10px] tracking-[0.25em] uppercase text-[#78716c] font-medium block">
                Batik Heritage
              </small>
            </div>
          </Link>

          <div className="hidden sm:block flex-1 max-w-md relative">
            <svg
              className="absolute left-3.5 top-2.5 text-[#78716c] w-4 h-4 pointer-events-none"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-4-4" />
            </svg>
            <input
              type="search"
              placeholder="Cari cagar budaya, gerai batik, kuliner..."
              className="w-full border border-[#e7e5e4] bg-[#fafaf9] text-[#1c1917] rounded-full py-2 pl-10 pr-4 text-xs tracking-wide focus:outline-none focus:border-[#c5a059] transition-colors"
            />
          </div>

          <div className="flex items-center gap-4 text-right">
            <Link
              href="/login"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase px-4 py-2 bg-[#1c1917] text-[#c5a059] hover:bg-[#c5a059] hover:text-white transition-all rounded shadow-sm"
            >
              Masuk
            </Link>
            <div className="flex items-center gap-3">
              <div className="hidden md:block">
                <small className="block text-[11px] tracking-wider uppercase text-[#78716c] font-normal">
                  Sugeng Rawuh
                </small>
                <b className="text-xs font-semibold text-[#1c1917]">Raden Mas Satria</b>
              </div>
              <Link href="/login" title="Profil Akun / Masuk">
                <div className="relative w-9 h-9 rounded-full bg-[#f5f5f4] border border-[#e7e5e4] hover:border-[#c5a059] transition-colors cursor-pointer">
                  <span className="absolute right-0 bottom-0 w-2.5 h-2.5 rounded-full bg-[#10b981] border-2 border-white" />
                </div>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Floating Dynamic Island Nav */}
      <nav
        aria-label="Navigasi utama"
        className="fixed z-50 bottom-4 md:bottom-auto md:top-16 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] md:w-auto max-w-[440px] md:max-w-max py-3 px-4 md:px-8 shadow-[0_10px_35px_rgba(0,0,0,0.5)] bg-[#0b0b0c]/95 border border-white/10 rounded-full backdrop-blur-md"
      >
        <ul className="flex items-center justify-between md:justify-center gap-3 sm:gap-6 md:gap-9 text-[10px] md:text-[11px] tracking-[0.14em] md:tracking-[0.22em] uppercase font-medium whitespace-nowrap">
          {navItems.map((item) => {
            const isActive = currentPath === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`relative py-1 transition-colors px-1 ${
                    isActive ? "text-white font-semibold" : "text-[#a1a1a6] hover:text-white"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#c5a059]" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}

