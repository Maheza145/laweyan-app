"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const HERITAGE_ITEMS = [
  {
    category: "Situs Bersejarah",
    title: "Masjid Laweyan",
    desc: "Situs bersejarah Syiar Islam tertua di Solo, didirikan pada era Kerajaan Pajang dengan perpaduan arsitektur Jawa Hindu-Islam.",
    image: "/images/masjid-laweyan.jpg",
  },
  {
    category: "Bangunan Ikonik",
    title: "Langgar Merdeka",
    desc: "Monumen ikonik kemerdekaan bergaya Art Deco bertingkat yang dulunya merupakan toko candu sebelum diwakafkan menjadi musala.",
    image: "/images/langgar-merdeka.jpg",
  },
  {
    category: "Cagar Budaya",
    title: "Kampoeng Batik Laweyan",
    desc: "Kawasan cagar budaya dengan arsitektur benteng khas saudagar batik yang kokoh dan lorong bersejarah nan asri.",
    image: "/images/gerbang-laweyan.jpg",
  },
  {
    category: "Tokoh Pendiri",
    title: "Makam Kyai Ageng Henis",
    desc: "Kompleks pusara leluhur Raja-raja Mataram Islam yang berjasa mengajarkan keterampilan membatik dan menenun pertama kali di Laweyan.",
    // image: "/images/gerbang-laweyan.jpg",
  },
  {
    category: "Tradisi Leluhur",
    title: "Seni Membatik Tulis",
    desc: "Jejak mula tradisi batik cap dan tulis nusantara dari era Ki Ageng Beluk, mewariskan motif klasik sarat filosofi spiritual Jawa.",
    image: "/images/membatik.jpg",
  },
  {
    category: "Ekologi Berkelanjutan",
    title: "IPAL Komunal",
    desc: "Inovasi instalasi pengolahan limbah pewarna batik terpadu ramah lingkungan, mewujudkan desa industri batik hijau bebas polusi sungai.",
    image: "/images/gerbang-laweyan.jpg",
  },
];

const RECOMMENDATION_ITEMS = [
  {
    tag: "Wisata Edukasi",
    title: "Batik Mahkota Laweyan",
    desc: "Pelopor batik bersertifikasi halal dengan paket kelas membatik tulis dan cap…",
    rating: 5,
    score: "4.9",
    reviews: 340,
    image: "/images/membatik.jpg",
  },
  {
    tag: "Gerai Batik",
    title: "Batik Merak Manis",
    desc: "Koleksi busana batik sutra kontemporer dengan motif flora-fauna khas keraton…",
    rating: 4,
    score: "4.8",
    reviews: 215,
    image: "/images/gerbang-laweyan.jpg",
  },
  {
    tag: "Kuliner Tradisional",
    title: "Roemah Laweyan Cafe",
    desc: "Menikmati wedang dongo, selat solo, dan seduhan kopi nusantara di teras rumah…",
    rating: 5,
    score: "4.9",
    reviews: 512,
    image: "/images/langgar-merdeka.jpg",
  },
  {
    tag: "Pusat Kerajinan",
    title: "Galeri Batik Putera Laweyan",
    desc: "Pusat belanja kain jarik lawasan, kemeja batik cap, serta aksesori kerajinan…",
    rating: 4,
    score: "4.7",
    reviews: 180,
    image: "/images/masjid-laweyan.jpg",
  },
];

const HERO_SLIDES = [
  // {
  //   image: "/images/gerbang-laweyan.jpg",
  //   title: "Kampoeng Batik Laweyan",
  // },
  {
    image: "/images/langgar-merdeka.jpg",
    title: "Langgar Merdeka",
  },
  // {
  //   image: "/images/membatik.jpg",
  //   title: "Seni Canting Membatik",
  // },
  // {
  //   image: "/images/masjid-laweyan.jpg",
  //   title: "Masjid Bersejarah Laweyan",
  // },
];

export default function Home() {
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const heritageScrollRef = useRef<HTMLDivElement>(null);
  const isHeritageHovered = useRef(false);

  useEffect(() => {
    const container = heritageScrollRef.current;
    if (!container) return;

    let animationFrameId: number;
    let currentScroll = container.scrollLeft;
    let targetScroll = container.scrollLeft;
    const autoSpeed = 0.7;

    const wrapScroll = () => {
      const halfWidth = container.scrollWidth / 2;
      if (halfWidth <= 0) return;
      if (currentScroll >= halfWidth) {
        currentScroll -= halfWidth;
        targetScroll -= halfWidth;
      } else if (currentScroll < 0) {
        currentScroll += halfWidth;
        targetScroll += halfWidth;
      }
    };

    const step = () => {
      if (!isHeritageHovered.current) {
        targetScroll += autoSpeed;
      }
      currentScroll += (targetScroll - currentScroll) * 0.08;
      wrapScroll();
      container.scrollLeft = currentScroll;
      animationFrameId = requestAnimationFrame(step);
    };

    animationFrameId = requestAnimationFrame(step);

    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        targetScroll += e.deltaY * 1.1;
      }
    };

    container.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      cancelAnimationFrame(animationFrameId);
      container.removeEventListener("wheel", handleWheel);
    };
  }, []);

  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);

    return () => clearInterval(slideInterval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
      const sections = ["home", "heritage", "sejarah", "gerai", "peta"];
      const scrollPos = window.scrollY + window.innerHeight * 0.35;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="font-sans antialiased text-[#1c1917] bg-white selection:bg-[#c5a059] selection:text-white">
      {/* Top Header */}
      <header className="relative z-20 bg-white/95 border-b border-[#e7e5e4] backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-3.5 flex items-center justify-between gap-6">
          <a href="#home" className="flex items-center gap-3">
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
          </a>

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
                <b className="text-xs font-semibold text-[#1c1917]">Egga Maheza</b>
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

      {/* Floating Dynamic Island Navigation Pill */}
      <nav
        aria-label="Navigasi utama"
        className={`fixed z-50 transition-all duration-500 ease-out left-1/2 -translate-x-1/2 
          bottom-4 md:bottom-auto w-[calc(100%-2rem)] md:w-auto max-w-[440px] md:max-w-max py-3 px-4 md:px-8
          ${
            isScrolled
              ? "md:top-3 md:py-2 md:px-6 shadow-xl"
              : "md:top-16 md:py-3 md:px-8 shadow-2xl"
          } 
          bg-[#0b0b0c]/95 border border-white/10 rounded-full backdrop-blur-md shadow-[0_10px_35px_rgba(0,0,0,0.5)]`}
      >
        <ul className="flex items-center justify-between md:justify-center gap-2 sm:gap-4 md:gap-10 text-[10px] md:text-[11px] tracking-[0.14em] md:tracking-[0.22em] uppercase font-medium whitespace-nowrap">
          {[
            { id: "home", label: "Home" },
            { id: "heritage", label: "Wisata" },
            { id: "gerai", label: "Gerai" },
            { id: "sejarah", label: "Heritage" },
            { id: "peta", label: "Kontak" },
          ].map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`relative py-1 transition-colors px-1 ${
                  activeSection === item.id
                    ? "text-white font-semibold"
                    : "text-[#a1a1a6] hover:text-white"
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#c5a059]" />
                )}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-[700px] md:min-h-[760px] flex items-center justify-center text-center text-white px-6 py-28 overflow-hidden bg-[#1c1917]"
      >
        {/* Background Slideshow with Automatic Smooth Crossfade */}
        <div className="absolute inset-0 z-0">
          {HERO_SLIDES.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                currentSlide === index ? "opacity-100 scale-105" : "opacity-0 scale-100"
              } transform transition-transform duration-[6000ms]`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover object-center"
              />
            </div>
          ))}
          {/* Dark Overlay Gradient to ensure high legibility of text */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/55 to-black/85 backdrop-brightness-75" />
        </div>

        {/* Hero Content */}
        <div className="max-w-4xl mx-auto z-10 relative">
          <p className="text-xs md:text-sm tracking-[0.35em] uppercase text-[#e7e5e4] font-medium flex items-center justify-center gap-3 after:h-px after:w-12 after:bg-[#c5a059] before:h-px before:w-12 before:bg-[#c5a059]">
            Selamat Datang di
          </p>
          <h1 className="font-serif text-5xl md:text-8xl tracking-tight my-6 leading-none drop-shadow-[0_4px_30px_rgba(0,0,0,0.8)]">
            Kampoeng Batik<br />
            <em className="italic text-[#e8d3a3]">Laweyan</em>
          </h1>
          <p className="text-base md:text-lg leading-relaxed text-[#e7e5e4] max-w-2xl mx-auto font-light drop-shadow-md">
            Menyusuri lorong sempit berdinding tinggi, kemegahan arsitektur
            saudagar batik, dan warisan kearifan adiluhung Kota Solo.
          </p>

          {/* Slide Indicator Dots */}
          <div className="flex justify-center items-center gap-2.5 mt-8">
            {HERO_SLIDES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`h-1.5 transition-all duration-300 rounded-full ${
                  currentSlide === idx
                    ? "w-8 bg-[#c5a059]"
                    : "w-2 bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Bottom Hero Info */}
        <div className="absolute left-8 bottom-6 hidden md:flex items-center gap-3.5 px-4 py-2.5 rounded-lg bg-black/40 backdrop-blur-md border border-white/20 text-left">
          <i className="w-9 h-9 rounded-full bg-white/10 grid place-items-center not-italic">
            ☀
          </i>
          <div>
            <div className="text-xs font-semibold tracking-wide">
              Surakarta, ID <span className="text-white/60">•</span>{" "}
              <span className="text-amber-200">29°C Cerah</span>
            </div>
            <small className="block text-[11px] text-[#d6d3d1]">
              Waktu terbaik jalan kaki: 08:30 - 11:00 WIB
            </small>
          </div>
        </div>
        <div className="absolute right-8 bottom-6 hidden md:block text-xs tracking-wider uppercase text-[#d6d3d1]">
          Kecamatan Laweyan, Kota Surakarta
        </div>
      </section>

      {/* Heritage Section */}
      <section id="heritage" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-xs font-semibold tracking-[0.3em] uppercase text-[#c5a059]">
              Warisan Luhur Nusantara
            </p>
            <h2 className="font-serif text-3xl md:text-5xl tracking-tight my-4 text-[#1c1917]">
              Destinasi Wisata Batik #1 Indonesia
            </h2>
            <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-[#c5a059] to-transparent mx-auto my-4" />
            <p className="text-sm md:text-base leading-relaxed text-[#57534e]">
              Laweyan bukan sekadar sentra perajin batik, melainkan labirin sejarah
              peradaban saudagar pribumi. Kawasan cagar budaya ini memadukan kemegahan
              arsitektur kolonial, Jawa, Tionghoa, serta denyut kehidupan komunitas perajin
              canting yang lestari lintas abad.
            </p>
            <div className="mt-6">
              <Link
                href="/wisata"
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase px-6 py-3 bg-[#1c1917] text-[#c5a059] hover:bg-[#c5a059] hover:text-white transition-all rounded shadow"
              >
                Lihat Detail Destinasi Wisata ↗
              </Link>
            </div>
          </div>

          <div className="relative overflow-hidden py-2">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-white to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-white to-transparent z-10" />
            <div
              ref={heritageScrollRef}
              onMouseEnter={() => {
                isHeritageHovered.current = true;
              }}
              onMouseLeave={() => {
                isHeritageHovered.current = false;
              }}
              className="flex gap-6 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {[...HERITAGE_ITEMS, ...HERITAGE_ITEMS].map((item, idx) => (
                <article
                  key={idx}
                  className="w-[320px] sm:w-[360px] shrink-0 flex gap-4 p-5 rounded border border-[#e7e5e4] bg-white hover:border-[#c5a059] hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="w-24 h-24 flex-none rounded bg-[#f5f5f4] border border-[#e7e5e4] overflow-hidden relative">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold tracking-wide uppercase text-[#c5a059] mt-1">
                      {item.category}
                    </p>
                    <h3 className="font-serif font-bold text-lg text-[#1c1917] my-1">
                      {item.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#57534e]">
                      {item.desc}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* History Section */}
      <section
        id="sejarah"
        className="py-28 px-6 text-center text-white bg-[#1c1917]"
        style={{
          background:
            "linear-gradient(90deg, #0c0a09, rgba(28,25,23,0.92), rgba(12,10,9,0.95))",
        }}
      >
        <div className="max-w-4xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#c5a059]/40 bg-[#c5a059]/10 text-[#c5a059] text-[11px] tracking-[0.25em] uppercase font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-[#c5a059]" />
            Kilasan Masa Keemasan
          </span>
          <h2 className="font-serif text-4xl md:text-6xl tracking-tight my-6">
            Sejarah &amp; Cagar Budaya
          </h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-[#c5a059] to-transparent mx-auto my-6" />
          <p className="text-base md:text-lg leading-relaxed text-[#d6d3d1]">
            Sejak awal abad ke-20, Laweyan melahirkan Sarekat Dagang Islam (SDI)
            di bawah kepemimpinan Samanhudi. Kejayaan para saudagar batik “Wong Ndoro
            Laweyan” tercermin dari arsitektur benteng tinggi yang menyimpan misteri,
            seni canting malam warisan leluhur, serta harmoni sosial yang kokoh hingga hari ini.
          </p>
          <div className="flex gap-6 justify-center flex-wrap mt-10 text-xs tracking-[0.2em] uppercase font-normal text-[#a8a29e]">
            <span>Berdiri Abad ke-14 Masehi</span>
            <span className="text-[#57534e]">•</span>
            <span>SK Cagar Budaya Nasional</span>
            <span className="text-[#57534e]">•</span>
            <span>Sentra Edukasi Batik Dunia</span>
          </div>
          <div className="mt-10">
            <Link
              href="/sejarah"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase px-6 py-3 border border-[#c5a059] text-[#c5a059] hover:bg-[#c5a059] hover:text-white transition-all rounded shadow"
            >
              Baca Selengkapnya Linimasa Sejarah ↗
            </Link>
          </div>
        </div>
      </section>

      {/* Recommendations Section */}
      <section id="gerai" className="py-24 bg-[#faf7f2]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-14">
            <div>
              <p className="text-xs font-semibold tracking-[0.3em] uppercase text-[#8b5a2b]">
                Kurasi Pilihan
              </p>
              <h2 className="font-serif text-3xl md:text-5xl tracking-tight text-[#1c1917] mt-2">
                Wisata Belanja, Edukasi &amp; Kuliner
              </h2>
            </div>
            <div className="flex flex-col items-start md:items-end gap-3">
              <p className="text-sm text-[#78716c] max-w-md md:text-right">
                Jelajahi workshop membatik interaktif, showroom batik tulis autentik
                berstandar kurasi tinggi, serta cicipi kuliner legendaris khas Solo.
              </p>
              <Link
                href="/gerai"
                className="text-xs font-semibold tracking-wider uppercase text-[#8b5a2b] hover:text-[#c5a059] transition-colors flex items-center gap-1.5"
              >
                Lihat Semua Gerai &amp; Menu Kuliner ↗
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {RECOMMENDATION_ITEMS.map((item, idx) => (
              <article
                key={idx}
                className="bg-white border border-[#e7e5e4] rounded overflow-hidden flex flex-col hover:-translate-y-1 hover:border-[#c5a059] hover:shadow-xl transition-all duration-300"
              >
                <div className="h-48 bg-[#f5f5f4] relative overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute left-0 top-4 bg-[#1c1917] text-[#e8d3a3] text-[10px] tracking-[0.22em] uppercase font-medium py-1.5 px-3">
                    {item.tag}
                  </span>
                </div>
                <div className="p-5 flex flex-col justify-between flex-1">
                  <div>
                    <h3 className="font-serif font-bold text-lg text-[#1c1917]">
                      {item.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#78716c] my-2">
                      {item.desc}
                    </p>
                  </div>
                  <div className="flex justify-between items-center border-t border-[#e7e5e4] pt-3 text-xs mt-3">
                    <span className="flex items-center gap-1.5">
                      <span className="text-[#f59e0b] tracking-wider">
                        {"★".repeat(item.rating)}
                        {"☆".repeat(5 - item.rating)}
                      </span>
                      <b className="font-semibold">{item.score}</b>
                    </span>
                    <small className="text-[#a8a29e]">
                      ({item.reviews} ulasan)
                    </small>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section id="peta" className="py-24 bg-[#1c1917] text-white">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-xs font-semibold tracking-[0.3em] uppercase text-[#c5a059]">
            Navigasi Wisatawan
          </p>
          <h2 className="font-serif text-3xl md:text-5xl tracking-tight my-2">
            Peta Destinasi Wisata
          </h2>
          <p className="text-sm text-[#a8a29e] max-w-2xl mb-12">
            Temukan rute jalan kaki menyusuri gang sempit cagar budaya Laweyan,
            halte batik solo trans terdekat, dan kantong parkir wisata.
          </p>

          <div className="relative h-[520px] rounded-lg border border-[#292524] overflow-hidden bg-[#252120] shadow-2xl">
            {/* Embedded Interactive Google Map */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4995.289776111059!2d110.79154791382759!3d-7.571320758078444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a150066710ddf%3A0x19ce51d759bff9f0!2sNol%20Kilometer%20Laweyan!5e1!3m2!1sid!2sid!4v1794561534125!5m2!1sid!2sid"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              className="w-full h-full grayscale-[25%] contrast-[1.05]"
              title="Peta Interaktif Nol Kilometer Kampoeng Batik Laweyan"
            />

            {/* Info Card Overlay */}
            <div className="absolute left-4 md:left-6 top-4 md:top-6 max-w-xs md:max-w-sm p-4 md:p-5 rounded-lg bg-[#1c1917]/95 border border-[#44403c] backdrop-blur-md shadow-xl pointer-events-auto">
              <div className="flex gap-3">
                <span className="w-10 h-10 rounded bg-[#c5a059]/20 border border-[#c5a059]/30 grid place-items-center text-lg flex-none">
                  📍
                </span>
                <div>
                  <small className="text-[10px] tracking-wider uppercase text-[#c5a059] font-semibold block">
                    Titik Pusat Nol Kilometer
                  </small>
                  <h4 className="font-bold text-sm md:text-base my-1 text-white">
                    Kampoeng Batik Laweyan
                  </h4>
                  <p className="text-[11px] md:text-xs text-[#d6d3d1] leading-relaxed">
                    Jl. Dr. Rajiman No. 521, Laweyan, Kec. Laweyan, Kota Surakarta, Jawa Tengah 57148
                  </p>
                </div>
              </div>
              <div className="flex justify-between items-center gap-4 mt-3 pt-3 border-t border-[#292524] text-[11px] text-[#a8a29e]">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#34d399]" />
                  Buka setiap hari
                </span>
                <a
                  href="https://maps.google.com/?q=Nol+Kilometer+Laweyan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#c5a059] hover:underline font-medium"
                >
                  Buka Google Maps ↗
                </a>
              </div>
            </div>

            {/* Route Chips */}
            <div className="absolute right-4 bottom-4 md:right-6 md:bottom-6 hidden sm:flex flex-col gap-2 pointer-events-auto">
              <a
                href="https://maps.google.com/?q=Kampoeng+Batik+Laweyan"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg bg-[#1c1917]/90 border border-[#44403c] text-xs text-[#e7e5e4] backdrop-blur-md hover:border-[#c5a059] transition-colors"
              >
                ◈ Rute Lorong Bersejarah
              </a>
              <a
                href="https://maps.google.com/?q=Parkir+Wisata+Laweyan"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg bg-[#1c1917]/90 border border-[#44403c] text-xs text-[#e7e5e4] backdrop-blur-md hover:border-[#c5a059] transition-colors"
              >
                ▣ Area Parkir Terpadu
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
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
              <Link href="/wisata" className="text-xs uppercase tracking-wider hover:text-white transition-colors">Wisata</Link>
              <span className="text-[#44403c]">•</span>
              <Link href="/sejarah" className="text-xs uppercase tracking-wider hover:text-white transition-colors">Sejarah</Link>
              <span className="text-[#44403c]">•</span>
              <Link href="/gerai" className="text-xs uppercase tracking-wider hover:text-white transition-colors">Gerai</Link>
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
    </div>
  );
}
