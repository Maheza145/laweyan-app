import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Link from "next/link";

const TIMELINE = [
  {
    year: "Abad ke-14 M",
    title: "Era Ki Ageng Beluk & Asal Usul Nama Laweyan",
    desc: "Nama Laweyan berakar dari kata 'Lawe' yang bermakna benang tenun putih halus. Pada masa Kerajaan Majapahit akhir, Ki Ageng Beluk mendirikan pemukiman di tepi sungai Kabanaran yang menjadi sentra pemintalan kapas dan benang tenun terbaik di Jawa.",
  },
  {
    year: "1546 Masehi",
    title: "Kedatangan Ki Ageng Henis & Masuknya Islam",
    desc: "Ki Ageng Henis (keturunan Raja Brawijaya V dan leluhur Dinasti Mataram Islam) bersahabat akrab dengan Ki Ageng Beluk. Melalui pendekatan dakwah yang arif, Ki Ageng Henis memperkenalkan teknik membatik ornamen spiritual dan mendirikan Masjid Laweyan.",
  },
  {
    year: "Era 1900-an",
    title: "Zaman Kejayaan 'Wong Ndoro Laweyan'",
    desc: "Revolusi teknik batik cap tembaga melipatgandakan produksi. Para juragan batik pribumi Laweyan menikmati kemakmuran luar biasa dan dijuluki 'Wong Ndoro Laweyan'. Mereka mendirikan rumah-rumah megah berpilar Indis yang dibentengi tembok tinggi.",
  },
  {
    year: "1905 - 1911 M",
    title: "Lahirnya Sarekat Dagang Islam (SDI) oleh Samanhudi",
    desc: "Menghadapi monopoli bahan baku kain & lilin oleh pedagang kolonial serta diskriminasi dagang, Kyai Haji Samanhudi bersama saudagar batik Laweyan mendirikan Sarekat Dagang Islam (SDI) pada 16 Oktober 1905, organisasi pergerakan nasional modern pertama di Hindia Belanda.",
  },
  {
    year: "2004 - Kini",
    title: "Kawasan Cagar Budaya & Desa Wisata Berkelanjutan",
    desc: "Masyarakat membentuk FPKBL (Forum Pengembangan Kampoeng Batik Laweyan). Laweyan bertransformasi menjadi kawasan konservasi cagar budaya terpadu berstandar internasional, pelopor IPAL komunal ramah lingkungan, dan sentra wisata edukasi batik.",
  },
];

export default function SejarahPage() {
  return (
    <div className="font-sans antialiased text-[#1c1917] bg-white selection:bg-[#c5a059] selection:text-white min-h-screen flex flex-col">
      <Navbar currentPath="/sejarah" />

      {/* Hero Header */}
      <section className="bg-[#1c1917] text-white pt-24 pb-16 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <p className="text-xs font-semibold tracking-[0.3em] uppercase text-[#c5a059]">
            Linimasa Peradaban
          </p>
          <h1 className="font-serif text-4xl md:text-6xl tracking-tight my-4">
            Sejarah Luhur &amp; Jejak Saudagar
          </h1>
          <p className="text-sm md:text-base text-[#d6d3d1] max-w-2xl leading-relaxed font-light">
            Menelusuri napak tilas peradaban saudagar pribumi Surakarta dari tepian Sungai Kabanaran abad ke-14, kebangkitan Sarekat Dagang Islam, hingga benteng megah yang lestari.
          </p>
        </div>
      </section>

      {/* Historical Overview */}
      <main className="flex-1 py-16 bg-[#faf7f2]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-white p-8 md:p-12 rounded-lg border border-[#e7e5e4] shadow-sm mb-16">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#1c1917] mb-6">
              Mengapa Laweyan Begitu Bersejarah?
            </h2>
            <div className="space-y-4 text-sm text-[#57534e] leading-relaxed font-light">
              <p>
                Kampoeng Batik Laweyan bukanlah sekadar kawasan pengrajin biasa, melainkan pusat peradaban ekonomi pribumi tertua di tanah Jawa. Sejak zaman Kerajaan Pajang, letaknya di bantaran sungai Kabanaran menjadikannya dermaga perahu dagang yang menghubungkan Solo dengan Bengawan Solo hingga ke bandar pelabuhan laut Jawa.
              </p>
              <p>
                Kemandirian para juragan batik Laweyan melahirkan strata sosial istimewa yaitu <em>"Wong Ndoro Laweyan"</em>—masyarakat saudagar yang memiliki kedaulatan ekonomi mandiri tanpa bergantung pada kas istana kolonial. Di balik tembok tebal benteng hunian mereka, tersimpan sejarah perjuangan martabat bangsa, lahirnya kelembagaan serikat buruh dagang pertama, dan teknik membatik adiluhung yang diwariskan turun-temurun.
              </p>
            </div>
          </div>

          {/* Timeline Section */}
          <div className="relative border-l-2 border-[#c5a059]/40 ml-4 md:ml-8 space-y-12 pb-8">
            {TIMELINE.map((node, i) => (
              <div key={i} className="relative pl-8 md:pl-12">
                {/* Node Dot */}
                <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-[#1c1917] border-2 border-[#c5a059]" />
                
                <span className="inline-block px-3 py-1 rounded bg-[#1c1917] text-[#c5a059] text-xs font-semibold tracking-wider uppercase mb-2">
                  {node.year}
                </span>
                <h3 className="font-serif text-xl md:text-2xl font-bold text-[#1c1917] mb-2">
                  {node.title}
                </h3>
                <p className="text-sm text-[#57534e] leading-relaxed font-light">
                  {node.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Key Figures */}
          <div className="mt-16 bg-white p-8 rounded-lg border border-[#e7e5e4]">
            <h3 className="font-serif text-2xl font-bold text-[#1c1917] mb-6">
              Tokoh Kunci Perintis Laweyan
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-5 rounded bg-[#faf7f2] border border-[#e7e5e4]">
                <b className="font-serif text-lg text-[#1c1917] block mb-1">Ki Ageng Beluk</b>
                <small className="text-[#8b5a2b] font-semibold text-[11px] uppercase tracking-wider block mb-2">Abad ke-14</small>
                <p className="text-xs text-[#78716c] leading-relaxed">
                  Tokoh pendiri awal peradaban pertenunan dan perdagangan kapas di bantaran kali Kabanaran sebelum era Pajang.
                </p>
              </div>
              <div className="p-5 rounded bg-[#faf7f2] border border-[#e7e5e4]">
                <b className="font-serif text-lg text-[#1c1917] block mb-1">Ki Ageng Henis</b>
                <small className="text-[#8b5a2b] font-semibold text-[11px] uppercase tracking-wider block mb-2">Tahun 1546 M</small>
                <p className="text-xs text-[#78716c] leading-relaxed">
                  Penasihat spiritual Sultan Hadiwijaya yang memadukan ajaran Islam dengan seni canting batik serta mendirikan Masjid Laweyan.
                </p>
              </div>
              <div className="p-5 rounded bg-[#faf7f2] border border-[#e7e5e4]">
                <b className="font-serif text-lg text-[#1c1917] block mb-1">KH. Samanhudi</b>
                <small className="text-[#8b5a2b] font-semibold text-[11px] uppercase tracking-wider block mb-2">Pahlawan Nasional (1868-1956)</small>
                <p className="text-xs text-[#78716c] leading-relaxed">
                  Saudagar batik visioner pelopor pergerakan kemerdekaan Indonesia dan pendiri Sarekat Dagang Islam (SDI).
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

