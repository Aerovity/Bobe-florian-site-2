"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap-config";

interface FloatingToolProps {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
  speed?: number;
}

export default function FloatingTool({
  children,
  className = "",
  intensity = 1,
  speed = 1,
}: FloatingToolProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!ref.current) return;

      const yRange = 20 * intensity;
      const xRange = 10 * intensity;
      const rotRange = 8 * intensity;
      const baseDuration = 3 / speed;

      gsap.to(ref.current, {
        y: `random(-${yRange}, ${yRange})`,
        x: `random(-${xRange}, ${xRange})`,
        rotation: `random(-${rotRange}, ${rotRange})`,
        duration: baseDuration + Math.random() * 2,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        delay: Math.random() * 2,
      });
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
