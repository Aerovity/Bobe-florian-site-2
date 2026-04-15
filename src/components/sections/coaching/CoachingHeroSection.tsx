"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap-config";

export default function CoachingHeroSection() {
  const heroContentRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!heroContentRef.current) return;
    gsap.fromTo(
      heroContentRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.3 }
    );
  });

  return (
    <section
      id="coaching-hero"
      className="relative pt-24 pb-10 flex items-center justify-center z-[2]"
    >
      {/* Title */}
      <div
        ref={heroContentRef}
        className="relative flex flex-col items-center text-center py-6"
      >
        <h1
          className="text-5xl sm:text-6xl md:text-7xl font-normal text-white tracking-[0.12em] uppercase mb-3"
          style={{ fontFamily: "var(--font-zodiak)", textShadow: "0 4px 12px rgba(0, 0, 0, 0.3)" }}
        >
          COACHING
        </h1>
        <p
          className="text-base sm:text-lg text-white/80 font-medium"
          style={{ fontFamily: "var(--font-satoshi)" }}
        >
          Votre ambition m&eacute;rite un plan.
        </p>
      </div>
    </section>
  );
}
