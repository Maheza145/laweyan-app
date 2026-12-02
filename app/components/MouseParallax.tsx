"use client";

import { useEffect, useRef } from "react";

export default function MouseParallax() {
  const layerSlowRef = useRef<HTMLDivElement>(null);
  const layerMediumRef = useRef<HTMLDivElement>(null);
  const layerFastRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId: number;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const animate = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      if (layerSlowRef.current) {
        layerSlowRef.current.style.transform = `translate3d(${currentX * -18}px, ${currentY * -18}px, 0)`;
      }
      if (layerMediumRef.current) {
        layerMediumRef.current.style.transform = `translate3d(${currentX * 28}px, ${currentY * 28}px, 0)`;
      }
      if (layerFastRef.current) {
        layerFastRef.current.style.transform = `translate3d(${currentX * -42}px, ${currentY * 36}px, 0)`;
      }

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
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
  );
}
