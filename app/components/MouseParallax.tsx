"use client";

import { useEffect, useRef } from "react";

export default function MouseParallax() {
  const gridRef = useRef<HTMLDivElement>(null);
  const layerSlowRef = useRef<HTMLDivElement>(null);
  const layerMediumRef = useRef<HTMLDivElement>(null);
  const layerFastRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;
    if (prefersReducedMotion || isTouchDevice) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let targetScrollY = window.scrollY;
    let currentScrollY = window.scrollY;
    let rafId: number;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleScroll = () => {
      targetScrollY = window.scrollY;
    };

    const animate = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      currentScrollY += (targetScrollY - currentScrollY) * 0.1;

      if (gridRef.current) {
        const gridY = -(currentScrollY * 0.08) % 32;
        gridRef.current.style.transform = `translate3d(${currentX * -10}px, ${currentY * -10 + gridY}px, 0)`;
      }
      if (layerSlowRef.current) {
        layerSlowRef.current.style.transform = `translate3d(${currentX * -18}px, ${currentY * -18 - currentScrollY * 0.05}px, 0)`;
      }
      if (layerMediumRef.current) {
        layerMediumRef.current.style.transform = `translate3d(${currentX * 28}px, ${currentY * 28 - currentScrollY * 0.1}px, 0)`;
      }
      if (layerFastRef.current) {
        layerFastRef.current.style.transform = `translate3d(${currentX * -42}px, ${currentY * 36 - currentScrollY * 0.15}px, 0)`;
      }

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div
          ref={gridRef}
          className="bg-grid-paper absolute -inset-16 will-change-transform"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
      >
        <div
          ref={layerSlowRef}
          className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#c5a059]/10 blur-3xl will-change-transform"
        />
        <div
          ref={layerMediumRef}
          className="absolute top-1/3 -right-28 w-80 h-80 rounded-full bg-[#c5a059]/10 blur-3xl will-change-transform"
        />
        <div
          ref={layerFastRef}
          className="absolute -bottom-24 left-1/3 w-72 h-72 rounded-full bg-[#1c1917]/5 blur-3xl will-change-transform"
        />
      </div>
    </>
  );
}
