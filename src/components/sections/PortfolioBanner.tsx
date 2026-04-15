"use client";

import { useRef } from "react";
import Image from "next/image";
import InteractiveHoverButton from "@/components/ui/interactive-hover-button";

export default function PortfolioBanner() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="relative overflow-hidden flex items-center justify-center"
    >
      {/* Image displayed at natural aspect ratio, full width */}
      <Image
        src="/assets/portfolio/portfolio-image.webp"
        alt="Portfolio"
        width={4000}
        height={462}
        className="w-full h-auto block"
        quality={100}
      />

      {/* CTA overlay centered */}
      <div className="absolute inset-0 flex items-center justify-center z-10">
        <InteractiveHoverButton
          text="Voir le portfolio"
          className="min-w-48 h-12 text-base shadow-xl"
        />
      </div>
    </section>
  );
}
