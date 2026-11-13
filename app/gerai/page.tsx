import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Link from "next/link";

const GERAI_LIST = [
  {
    id: "batik-mahkota",
    name: "Batik Mahkota Laweyan",
    category: "Showroom & Sentra Edukasi Halal",
    rating: 4.9,
    reviews: 340,
    address: "Jl. Sayangan Kulon No. 9, Laweyan",
    whatsapp: "+62 812-3456-7890",
    image: "/images/membatik.jpg",
    features: [
      "Pelopor Batik Bersertifikasi Halal Pertama di Indonesia",
      "Paket Kursus Membatik Singkat untuk Turis & Pelajar",
      "Koleksi Motif Abstrak Kontemporer & Klasik Keraton",
    ],
    desc: "Batik Mahkota dipimpin oleh generasi penerus juragan batik terkemuka di Solo. Terkenal dengan inovasi pewarnaan ramah lingkungan dan proses batik berstandar sertifikasi halal. Di sini pengunjung dapat berbelanja busana berkualitas tinggi sekaligus mengikuti pelatihan mencanting.",
  },
  {
    id: "batik-merak-manis",
    name: "Batik Merak Manis",
    category: "Batik Sutra & Busana Eksklusif",
    rating: 4.8,
    reviews: 215,
    address: "Jl. Dr. Rajiman No. 533, Laweyan",
    whatsapp: "+62 813-9876-5432",
    image: "/images/gerbang-laweyan.jpg",
    features: [
      "Spesialis Kain Sutra Crepe & Sutra ATBM",
      "Motif Flora Fauna Klasik Halus Solo-Jogja",
      "Layanan Custom Jahit Busana Formal Pria & Wanita",
    ],
    desc: "Menyediakan koleksi busana batik premium dengan ketelitian canting yang luar biasa. Sangat diminati oleh kolektor batik dan tamu kenegaraan yang mencari kain batik tulis asli berbahan sutra lembut.",
  },
  {
    id: "roemah-laweyan",
    name: "Roemah Laweyan Cafe & Resto",
    category: "Kuliner Tradisional & Suasana Indis",
    rating: 4.9,
    reviews: 512,
    address: "Jl. Setono No. 8, Laweyan",
    whatsapp: "+62 815-1234-5678",
    image: "/images/langgar-merdeka.jpg",
    features: [
      "Menu Legendaris: Selat Solo, Nasi Liwet, Wedang Dongo",
      "Arsitektur Rumah Saudagar Kuno Beratap Tinggi",
      "Ruang Santai Asri di Halaman Benteng Dalam",
    ],
    desc: "Setelah lelah menyusuri gang sempit berbenteng, Roemah Laweyan adalah tempat terbaik melepas dahaga. Menikmati seduhan kopi lokal Solo dan santapan tradisional dalam suasana otentik ruang tamu rumah juragan batik tempo doeloe.",
  },
  {
    id: "galeri-putera-laweyan",
    name: "Galeri Batik Putera Laweyan",
    category: "Pusat Kerajinan & Kain Jarik Lawasan",
    rating: 4.7,
    reviews: 180,
    address: "Jl. Sidoluhur No. 22, Laweyan",
    whatsapp: "+62 818-5555-4321",
    image: "/images/masjid-laweyan.jpg",
    features: [
      "Ragam Kemeja Batik Cap Pria Siap Pakai",
      "Kain Jarik Lawasan Antik Motif Parang, Sido Asih, Truntum",
      "Souvenir Kerajinan Tas, Kipas & Aksesori Batik",
    ],
    desc: "Galeri belanja favorit wisatawan keluarga dengan rentang harga yang ramah di kantong tanpa mengorbankan kualitas kain. Menyediakan beraneka ragam cendera mata batik khas Solo.",
  },
];

export default function GeraiPage() {
  return (
    <div className="font-sans antialiased text-[#1c1917] bg-white selection:bg-[#c5a059] selection:text-white min-h-screen flex flex-col">
      <Navbar currentPath="/gerai" />

      {/* Header Banner */}
      <section className="bg-[#1c1917] text-white pt-24 pb-16 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <p className="text-xs font-semibold tracking-[0.3em] uppercase text-[#c5a059]">
            Belanja, Edukasi &amp; Rasa
          </p>
          <h1 className="font-serif text-4xl md:text-6xl tracking-tight my-4">
            Gerai Pilihan &amp; Kuliner Legendaris
          </h1>
          <p className="text-sm md:text-base text-[#d6d3d1] max-w-2xl leading-relaxed font-light">
            Daftar showroom batik tulis autentik, galeri kerajinan khas, workshop edukasi interaktif, dan resto bernuansa rumah saudagar tempo doeloe.
          </p>
        </div>
      </section>

      {/* Content Grid */}
      <main className="flex-1 py-16 bg-[#faf7f2]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {GERAI_LIST.map((gerai) => (
              <article
                key={gerai.id}
                className="bg-white border border-[#e7e5e4] rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col"
              >
                <div className="h-64 relative overflow-hidden">
                  <img
                    src={gerai.image}
                    alt={gerai.name}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-4 left-4 bg-[#1c1917]/90 text-[#c5a059] text-[10px] tracking-[0.2em] uppercase font-semibold py-1 px-3 rounded backdrop-blur-sm">
                    {gerai.category}
                  </span>
                  <div className="absolute bottom-4 right-4 bg-white/95 px-3 py-1 rounded text-xs font-bold text-[#1c1917] flex items-center gap-1 shadow">
                    <span className="text-[#f59e0b]">★</span> {gerai.rating} <span className="text-[#78716c] font-normal">({gerai.reviews})</span>
                  </div>
                </div>

                <div className="p-6 md:p-8 flex flex-col justify-between flex-1">
                  <div>
                    <h2 className="font-serif text-2xl font-bold text-[#1c1917] mb-2">
                      {gerai.name}
                    </h2>
                    <p className="text-xs text-[#78716c] mb-4">
                      📍 {gerai.address}
                    </p>
                    <p className="text-sm text-[#57534e] leading-relaxed mb-6 font-light">
                      {gerai.desc}
                    </p>

                    <div className="mb-6">
                      <b className="block text-xs uppercase tracking-wider text-[#1c1917] mb-2 font-semibold">
                        Keunggulan &amp; Fasilitas:
                      </b>
                      <ul className="space-y-1.5 text-xs text-[#57534e]">
                        {gerai.features.map((feat, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-[#c5a059]">◈</span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#e7e5e4] flex items-center justify-between">
                    <span className="text-xs text-[#78716c]">
                      Kontak: <strong className="text-[#1c1917]">{gerai.whatsapp}</strong>
                    </span>
                    <a
                      href={`https://wa.me/${gerai.whatsapp.replace(/[^0-9]/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs tracking-wider uppercase font-semibold px-4 py-2 bg-[#1c1917] text-[#c5a059] hover:bg-[#c5a059] hover:text-white transition-colors rounded"
                    >
                      Hubungi Gerai ↗
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

