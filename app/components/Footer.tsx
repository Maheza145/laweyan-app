import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-[#292524] py-14 text-[#a8a29e]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pb-10 border-b border-[#292524]">
          <div className="flex items-center gap-3">
            <i className="w-8 h-8 rounded-full border border-[#44403c] grid place-items-center text-[#c5a059] not-italic text-sm">
              ✦
            </i>
            <div>
              <b className="font-serif text-sm tracking-wider text-[#e7e5e4] block">
                KAMPOENG BATIK LAWEYAN
              </b>
              <small className="text-[10px] tracking-wider uppercase text-[#78716c]">
                Cagar Budaya &amp; Sentra Industri Kreatif Solo
              </small>
            </div>
          </div>
          <div className="flex gap-4">
            <Link href="/" className="hover:text-white transition-colors text-xs uppercase tracking-wider">Home</Link>
            <span className="text-[#44403c]">•</span>
            <Link href="/wisata" className="hover:text-white transition-colors text-xs uppercase tracking-wider">Wisata</Link>
            <span className="text-[#44403c]">•</span>
            <Link href="/sejarah" className="hover:text-white transition-colors text-xs uppercase tracking-wider">Sejarah</Link>
            <span className="text-[#44403c]">•</span>
            <Link href="/gerai" className="hover:text-white transition-colors text-xs uppercase tracking-wider">Gerai</Link>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 text-[11px] text-[#78716c]">
          <div className="flex items-center gap-4 flex-wrap uppercase tracking-wider">
            <a href="#" className="hover:text-white transition-colors">Halaman FPKBL</a>
            <span>•</span>
            <a href="#" className="hover:text-white transition-colors">Blog &amp; Publikasi</a>
            <span>•</span>
            <a href="#" className="hover:text-white transition-colors">Regulasi Cagar Budaya</a>
            <span>•</span>
            <a href="#" className="hover:text-white transition-colors">Mitra Wisata</a>
          </div>
          <span>
            Copyright © 2026 Kampoeng Batik Laweyan. Seluruh Hak Cipta Dilindungi.
          </span>
        </div>
      </div>
    </footer>
  );
}

