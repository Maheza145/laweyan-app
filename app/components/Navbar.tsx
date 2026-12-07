"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles, LogIn } from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "Beranda" },
  { href: "/wisata", label: "Wisata" },
  { href: "/sejarah", label: "Sejarah" },
  { href: "/gerai", label: "Gerai" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navigasi utama"
      className="fixed z-50 bottom-4 md:bottom-auto md:top-5 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] md:w-auto max-w-[520px] md:max-w-max py-2.5 px-4 md:px-6 shadow-[0_10px_35px_rgba(0,0,0,0.45)] bg-[#0b0b0c]/95 border border-white/10 rounded-full backdrop-blur-md"
    >
      <div className="flex items-center justify-between md:justify-center gap-3 sm:gap-5 md:gap-7">
        <Link
          href="/"
          aria-label="Beranda Kampoeng Batik Laweyan"
          className="hidden sm:flex items-center gap-2 text-[#c5a059] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c5a059]/40 rounded-full p-1"
        >
          <Sparkles className="w-4 h-4" aria-hidden="true" />
          <span className="font-serif text-xs tracking-widest uppercase text-white font-semibold">
            Laweyan
          </span>
        </Link>

        <ul className="flex items-center justify-between md:justify-center gap-3 sm:gap-5 md:gap-6 text-xs tracking-[0.14em] uppercase font-medium whitespace-nowrap">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`relative py-1 px-1.5 rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c5a059]/40 ${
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

        <Link
          href="/login"
          className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase px-3.5 py-1.5 bg-[#c5a059] text-[#1c1917] hover:bg-[#e8d3a3] transition-colors rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c5a059]/40 shrink-0"
        >
          <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Masuk</span>
        </Link>
      </div>
    </nav>
  );
}
