"use client";

import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const hasLoadedBefore =
      sessionStorage.getItem("laweyan_initial_loaded") === "true";

    if (prefersReducedMotion || hasLoadedBefore) {
      setIsVisible(false);
      return;
    }

    document.body.style.overflow = "hidden";
    const startTime = performance.now();
    const duration = 3000;
    let rafId: number;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const ratio = Math.min(1, elapsed / duration);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        sessionStorage.setItem("laweyan_initial_loaded", "true");
        setIsFadingOut(true);
        document.body.style.overflow = "";
        setTimeout(() => setIsVisible(false), 700);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      document.body.style.overflow = "";
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      aria-live="polite"
      aria-label="Memuat halaman utama Kampoeng Batik Laweyan"
      className={`fixed inset-0 w-screen h-dvh z-[100] flex flex-col items-center justify-center bg-[#1c1917] text-white transition-opacity duration-700 ease-out ${
        isFadingOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center text-center px-6">
        <div className="w-16 h-16 rounded-full bg-[#292524] border border-[#c5a059]/40 grid place-items-center text-[#c5a059] text-2xl mb-6 animate-pulse shadow-[0_0_30px_rgba(197,160,89,0.2)]">
          ✦
        </div>

        <p className="text-[10px] tracking-[0.35em] uppercase text-[#c5a059] font-medium mb-2">
          Batik Heritage
        </p>
        <h2 className="font-serif text-3xl md:text-4xl tracking-wider text-white mb-8">
          LAWEYAN
        </h2>

        <div className="w-56 md:w-64 h-[2px] bg-white/10 rounded-full overflow-hidden mb-3">
          <div
            className="h-full bg-gradient-to-r from-[#c5a059] via-[#e8d3a3] to-[#c5a059] transition-[width] duration-75 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <span className="text-[11px] tracking-[0.25em] uppercase text-[#a1a1a6] font-mono">
          Memuat {progress}%
        </span>
      </div>
    </div>
  );
}
