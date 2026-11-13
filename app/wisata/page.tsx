import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Link from "next/link";

const WISATA_DETAILS = [
  {
    id: "masjid-laweyan",
    title: "Masjid Laweyan (1546 M)",
    category: "Situs Religi & Sejarah",
    tagline: "Masjid Tertua di Surakarta warisan Kerajaan Pajang",
    image: "/images/masjid-laweyan.jpg",
    location: "Dusun Belukan RT 04 / RW 04, Pajang, Laweyan",
    jam: "Setiap hari (24 Jam untuk ibadah)",
    ticket: "Gratis / Donasi Infaq",
    desc: "Masjid Laweyan dibangun pada masa pemerintahan Sultan Hadiwijaya (Jaka Tingkir) di Kerajaan Pajang sekitar tahun 1546. Arsitektur bangunan ini sangat unik karena memadukan corak candi Hindu-Jawa dengan unsur Islam, mencerminkan akulturasi damai masa peralihan Kerajaan Majapahit/Pajang menuju Kesultanan Mataram.",
    highlights: [
      "Struktur pilar kayu jati kuno berukir yang masih kokoh sejak abad ke-16.",
      "Bedug bersejarah dan sumur tua yang diyakini tidak pernah kering.",
      "Kompleks pemakaman Ki Ageng Henis di sisi barat masjid.",
    ],
  },
  {
    id: "langgar-merdeka",
    title: "Langgar Merdeka",
    category: "Arsitektur Art Deco & Sejarah Pergerakan",
    tagline: "Ikonik arsitektur dua lantai saksi pergerakan kemerdekaan",
    image: "/images/langgar-merdeka.jpg",
    location: "Jl. Dr. Radjiman No. 565, Laweyan",
    jam: "Setiap hari (Waktu Sholat)",
    ticket: "Gratis",
    desc: "Langgar Merdeka berdiri megah di sudut jalan dengan ciri khas menara bertingkat berarsitektur perpaduan Art Deco Eropa dan tradisi lokal. Bangunan ini awalnya merupakan tempat perniagaan candu masa kolonial sebelum akhirnya dibeli dan diwakafkan oleh saudagar H. Imam Mashadi pada era 1940-an sebagai pusat ibadah dan konsolidasi laskar kemerdekaan.",
    highlights: [
      "Gaya arsitektur langka dengan menara jam pemantau bergaya Art Deco.",
      "Warna cat hijau toska klasik yang khas dan dipertahankan keasliannya.",
      "Ditetapkan sebagai Cagar Budaya Peringkat Kota Surakarta.",
    ],
  },
  {
    id: "lorong-benteng",
    title: "Lorong Gang Sempit Berbenteng Tinggi",
    category: "Cagar Budaya Tata Kota",
    tagline: "Sensasi menyusuri labirin privasi kaum saudagar Solo tempo dulu",
    image: "/images/gerbang-laweyan.jpg",
    location: "Kawasan Inti Kampung Batik Laweyan",
    jam: "Sepanjang hari (Disarankan 08.00 - 17.00 WIB)",
    ticket: "Gratis",
    desc: "Ciri khas paling ikonik dari Kampoeng Batik Laweyan adalah tata ruang lorong berliku yang diapit tembok-tembok benteng setinggi 3 hingga 5 meter. Struktur benteng tebal ini dirancang oleh para saudagar batik zaman dahulu untuk melindungi privasi keluarga, tempat penyimpanan kain mori & malam bernilai tinggi, serta keamanan dari intaian pihak kolonial Belanda.",
    highlights: [
      "Spot foto arsitektural klasik yang otentik dan instagramable.",
      "Pintu gerbang kayu kuno berukuran raksasa (Regol).",
      "Kawasan bebas polusi yang sangat nyaman dinikmati dengan berjalan kaki atau sepeda ontel.",
    ],
  },
  {
    id: "workshop-canting",
    title: "Sentra Edukasi Batik Tradisional",
    category: "Edukasi & Workshop Interaktif",
    tagline: "Belajar langsung seni mencanting batik tulis dari para maestro",
    image: "/images/membatik.jpg",
    location: "Workshop mitra FPKBL Laweyan",
    jam: "08.30 - 16.30 WIB",
    ticket: "Paket mulai Rp 35.000 / orang",
    desc: "Nikmati pengalaman memegang canting dengan cairan lilin malam panas di atas kain mori. Anda akan dipandu oleh perajin asli Laweyan mulai dari membuat pola (nglengreng), mencanting, proses pewarnaan alami atau sintetis, hingga proses pelepasan lilin (nglorod) dan membawa pulang hasil batik karya sendiri.",
    highlights: [
      "Kelas praktek langsung untuk perorangan, pelajar, maupun keluarga.",
      "Pilihan batik tulis canting tradisional atau teknik batik cap tembaga.",
      "Batik hasil karya sendiri dapat langsung dibawa pulang sebagai cendera mata.",
    ],
  },
];

export default function WisataPage() {
  return (
    <div className="font-sans antialiased text-[#1c1917] bg-white selection:bg-[#c5a059] selection:text-white min-h-screen flex flex-col">
      <Navbar currentPath="/wisata" />

      {/* Header Banner */}
      <section className="bg-[#1c1917] text-white pt-24 pb-16 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <p className="text-xs font-semibold tracking-[0.3em] uppercase text-[#c5a059]">
            Eksplorasi Destinasi
          </p>
          <h1 className="font-serif text-4xl md:text-6xl tracking-tight my-4">
            Destinasi Wisata &amp; Cagar Budaya
          </h1>
          <p className="text-sm md:text-base text-[#d6d3d1] max-w-2xl leading-relaxed font-light">
            Temukan kekayaan sejarah, keelokan arsitektur saudagar tempo dulu, serta ragam workshop interaktif di lorong-lorong cagar budaya Kampoeng Batik Laweyan.
          </p>
        </div>
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-[radial-gradient(#c5a059_1px,transparent_1px)] [background-size:20px_20px] opacity-15" />
      </section>

      {/* Main Content List */}
      <main className="flex-1 py-16 bg-[#faf7f2]">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          {WISATA_DETAILS.map((item, index) => (
            <article
              key={item.id}
              id={item.id}
              className={`bg-white border border-[#e7e5e4] rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              <div className={`lg:col-span-5 h-[340px] lg:h-full min-h-[300px] relative ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-4 left-4 bg-[#1c1917]/90 text-[#c5a059] text-[10px] tracking-[0.2em] uppercase font-semibold py-1.5 px-3 rounded backdrop-blur-sm">
                  {item.category}
                </span>
              </div>

              <div className={`lg:col-span-7 p-6 lg:p-10 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                <span className="text-xs font-semibold text-[#8b5a2b] tracking-wider uppercase">
                  {item.tagline}
                </span>
                <h2 className="font-serif text-2xl lg:text-3xl font-bold text-[#1c1917] mt-2 mb-4">
                  {item.title}
                </h2>
                <p className="text-sm text-[#57534e] leading-relaxed mb-6 font-light">
                  {item.desc}
                </p>

                {/* Info Pills */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6 p-4 rounded bg-[#faf7f2] border border-[#e7e5e4] text-xs">
                  <div>
                    <b className="block text-[#1c1917] mb-1">📍 Lokasi:</b>
                    <span className="text-[#78716c]">{item.location}</span>
                  </div>
                  <div>
                    <b className="block text-[#1c1917] mb-1">🕒 Jam Kunjungan:</b>
                    <span className="text-[#78716c]">{item.jam}</span>
                  </div>
                  <div>
                    <b className="block text-[#1c1917] mb-1">🎟️ Tiket / Biaya:</b>
                    <span className="text-[#78716c]">{item.ticket}</span>
                  </div>
                </div>

                {/* Highlights */}
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1c1917] mb-2.5">
                    Daya Tarik Utama:
                  </h3>
                  <ul className="space-y-1.5 text-xs text-[#57534e]">
                    {item.highlights.map((hl, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#c5a059] font-bold">✓</span>
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}

