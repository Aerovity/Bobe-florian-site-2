"use client";

import { useRef } from "react";
import Image from "next/image";
import { ABOUT_BIO, ABOUT_NDA } from "@/lib/constants";
import ScrollReveal from "@/components/animations/ScrollReveal";
import TypewriterParagraphs from "@/components/animations/TypewriterParagraphs";

function TiltLogo({
  src,
  alt,
  href,
}: {
  src: string;
  alt: string;
  href: string;
}) {
  const innerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = innerRef.current;
    if (!el) return;
    const { left, top, width, height } = el.getBoundingClientRect();
    const rotY = ((e.clientX - left - width / 2) / (width / 2)) * 14;
    const rotX = ((e.clientY - top - height / 2) / (height / 2)) * -14;
    el.style.transform = `rotateY(${rotY}deg) rotateX(${rotX}deg) scale3d(1.12, 1.12, 1.12)`;
  };

  const handleMouseLeave = () => {
    const el = innerRef.current;
    if (!el) return;
    el.style.transform = "rotateY(0deg) rotateX(0deg) scale3d(1, 1, 1)";
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: "800px" }}
      className="block"
    >
      <div
        ref={innerRef}
        className="transition-transform duration-200 ease-out will-change-transform"
        style={{ transformStyle: "preserve-3d" }}
      >
        <Image
          src={src}
          alt={alt}
          width={160}
          height={80}
          className="h-16 w-auto object-contain pointer-events-none"
        />
      </div>
    </a>
  );
}

const CLIENT_LOGOS = [
  {
    src: "/assets/about/logo-dardo.webp",
    alt: "Dardo Studios",
    href: "https://www.dardostudios.com",
  },
  {
    src: "/assets/about/logo-marvel-snap.webp",
    alt: "Marvel Snap",
    href: "https://www.marvelsnap.com",
  },
  {
    src: "/assets/about/logo-tower-of-god.webp",
    alt: "Tower of God",
    href: "https://towerofgod.com",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal direction="up">
          <h2 className="text-center text-sm font-semibold tracking-[0.2em] uppercase text-muted-foreground mb-16">
            Qui suis-je ?
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Bio */}
          <ScrollReveal direction="left">
            <div>
              <h3
                className="text-5xl md:text-6xl mb-8 text-primary"
                style={{ fontFamily: "var(--font-amertha)" }}
              >
                Bobe Florian
              </h3>

              <TypewriterParagraphs
                paragraphs={ABOUT_BIO}
                className="text-sm md:text-base text-muted-foreground leading-relaxed"
                paragraphClassName="mb-4 last:mb-0"
                stagger={0.004}
                paragraphGap={0.08}
              />

              {/* Client Logos — large, in container, interactive */}
              <div className="mt-8 rounded-2xl border-2 border-white p-6">
                <div className="flex items-center justify-center gap-8">
                  {CLIENT_LOGOS.map((logo) => (
                    <TiltLogo
                      key={logo.alt}
                      src={logo.src}
                      alt={logo.alt}
                      href={logo.href}
                    />
                  ))}
                </div>
              </div>

              <p className="text-xs text-muted-foreground/60 mt-6 italic">
                {ABOUT_NDA}
              </p>
            </div>
          </ScrollReveal>

          {/* Right: Portrait (no frame overlay) */}
          <ScrollReveal direction="right">
            <div className="relative flex justify-center lg:justify-end">
              <div className="relative w-[400px] md:w-[520px]">
                <Image
                  src="/assets/about/portrait.webp"
                  alt="BOBE Florian"
                  width={400}
                  height={500}
                  className="w-full h-auto rounded-2xl"
                />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
