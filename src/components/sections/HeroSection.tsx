"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap-config";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  // Entry animation
  useGSAP(() => {
    if (!heroContentRef.current) return;
    gsap.fromTo(
      heroContentRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.5 }
    );
  });

  // Mouse-tracking 3D parallax
  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    if (!section || !image) return;

    // Disable on touch devices
    const hasHover = window.matchMedia("(hover: hover)").matches;
    if (!hasHover) return;

    const xTo = gsap.quickTo(image, "rotateY", {
      duration: 0.6,
      ease: "power2.out",
    });
    const yTo = gsap.quickTo(image, "rotateX", {
      duration: 0.6,
      ease: "power2.out",
    });

    const handleMouseMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      const normalizedX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const normalizedY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      xTo(normalizedX * 8);
      yTo(-normalizedY * 5);
    };

    const handleMouseLeave = () => {
      xTo(0);
      yTo(0);
    };

    section.addEventListener("mousemove", handleMouseMove);
    section.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      section.removeEventListener("mousemove", handleMouseMove);
      section.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ perspective: "1000px" }}
    >
      {/* Bottom gradient fade into page background */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#efeefd] to-transparent z-10" />

      {/* Full-screen image with 3D parallax */}
      <div
        ref={imageRef}
        className="absolute inset-0 z-0"
        style={{ transformStyle: "preserve-3d", willChange: "transform" }}
      >
        <Image
          src="/assets/COACHING - Hero merged.png"
          alt="Coaching - Passer au niveau supérieur"
          fill
          className="object-cover"
          priority
          quality={90}
        />
      </div>

      {/* Buttons overlaid on image, positioned under "PASSER AU NIVEAU SUPÉRIEUR" */}
      <div
        ref={heroContentRef}
        className="absolute bottom-[24%] sm:bottom-[26%] left-1/2 -translate-x-1/2 z-20 flex flex-col sm:flex-row gap-4"
      >
        <Button
          size="lg"
          className="rounded-full px-8 py-6 bg-white text-primary font-semibold hover:bg-white/90 shadow-lg text-base"
        >
          Rejoindre
        </Button>
        <Button
          variant="outline"
          size="lg"
          className="rounded-full px-8 py-6 border-2 border-white text-white font-semibold hover:bg-white/10 text-base bg-transparent"
        >
          En savoir plus
        </Button>
      </div>
    </section>
  );
}
