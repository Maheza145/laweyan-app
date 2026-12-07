import Link from "next/link";
import { Sparkles } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-[#292524] py-14 text-[#a8a29e]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pb-10 border-b border-[#292524]">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full border border-[#44403c] grid place-items-center text-[#c5a059]">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
            </span>
            <div>
              <b className="font-serif text-sm tracking-wider text-[#e7e5e4] block">
                KAMPOENG BATIK LAWEYAN
              </b>
              <small className="text-xs tracking-wider uppercase text-[#a8a29e]">
                Cagar Budaya &amp; Sentra Industri Kreatif Solo
              </small>
            </div>
          </div>
          <div className="flex gap-4">
            <Link
              href="/"
              className="hover:text-white transition-colors text-xs uppercase tracking-wider focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c5a059]/40 rounded px-1"
            >
              Beranda
            </Link>
            <span className="text-[#44403c]" aria-hidden="true">•</span>
            <Link
              href="/wisata"
              className="hover:text-white transition-colors text-xs uppercase tracking-wider focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c5a059]/40 rounded px-1"
            >
              Wisata
            </Link>
            <span className="text-[#44403c]" aria-hidden="true">•</span>
            <Link
              href="/sejarah"
              className="hover:text-white transition-colors text-xs uppercase tracking-wider focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c5a059]/40 rounded px-1"
            >
              Sejarah
            </Link>
            <span className="text-[#44403c]" aria-hidden="true">•</span>
            <Link
              href="/gerai"
              className="hover:text-white transition-colors text-xs uppercase tracking-wider focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c5a059]/40 rounded px-1"
            >
              Gerai
            </Link>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 text-xs text-[#a8a29e]">
          <span>Kecamatan Laweyan, Kota Surakarta, Jawa Tengah</span>
          <span>
            Copyright © 2026 Kampoeng Batik Laweyan. Seluruh Hak Cipta Dilindungi.
          </span>
        </div>
      </div>
    </footer>
  );
}
