"use client";

import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface BeamsBackgroundProps {
  className?: string;
  children?: React.ReactNode;
  intensity?: "subtle" | "medium" | "strong";
}

interface Beam {
  x: number;
  y: number;
  width: number;
  length: number;
  angle: number;
  speed: number;
  opacity: number;
  hue: number;
  saturation: number;
  lightness: number;
  pulse: number;
  pulseSpeed: number;
}

function createBeam(width: number, height: number): Beam {
  // Sunrise palette on purple: warm pinks, soft oranges, golden, rose
  const palettes = [
    { hue: 25, sat: 80, light: 70 },   // warm orange
    { hue: 340, sat: 70, light: 72 },  // soft pink
    { hue: 320, sat: 65, light: 68 },  // rose
    { hue: 35, sat: 75, light: 75 },   // golden
    { hue: 15, sat: 75, light: 65 },   // deep orange
    { hue: 280, sat: 50, light: 75 },  // light purple
    { hue: 300, sat: 60, light: 70 },  // magenta-pink
  ];
  const p = palettes[Math.floor(Math.random() * palettes.length)];
  const angle = -35 + Math.random() * 10;

  return {
    x: Math.random() * width * 1.5 - width * 0.25,
    y: Math.random() * height * 1.5 - height * 0.25,
    width: 30 + Math.random() * 60,
    length: height * 2.5,
    angle,
    speed: 0.6 + Math.random() * 1.2,
    opacity: 0.28 + Math.random() * 0.25,
    hue: p.hue,
    saturation: p.sat,
    lightness: p.light,
    pulse: Math.random() * Math.PI * 2,
    pulseSpeed: 0.02 + Math.random() * 0.03,
  };
}

export function BeamsBackground({
  className,
  children,
  intensity = "strong",
}: BeamsBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const beamsRef = useRef<Beam[]>([]);
  const animationFrameRef = useRef<number>(0);
  const MINIMUM_BEAMS = 20;

  const opacityMap = {
    subtle: 0.7,
    medium: 0.85,
    strong: 1,
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const updateCanvasSize = () => {
      const dpr = window.devicePixelRatio || 1;
      const parent = canvas.parentElement;
      const w = parent?.clientWidth || window.innerWidth;
      const h = parent?.clientHeight || window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.scale(dpr, dpr);

      const totalBeams = MINIMUM_BEAMS * 1.5;
      beamsRef.current = Array.from({ length: totalBeams }, () =>
        createBeam(w, h)
      );
    };

    updateCanvasSize();
    window.addEventListener("resize", updateCanvasSize);

    function resetBeam(beam: Beam, index: number, totalBeams: number) {
      if (!canvas) return beam;
      const parent = canvas.parentElement;
      const w = parent?.clientWidth || window.innerWidth;
      const h = parent?.clientHeight || window.innerHeight;

      const column = index % 3;
      const spacing = w / 3;

      beam.y = h + 100;
      beam.x =
        column * spacing +
        spacing / 2 +
        (Math.random() - 0.5) * spacing * 0.5;
      beam.width = 100 + Math.random() * 100;
      beam.speed = 0.5 + Math.random() * 0.4;

      // Re-pick sunrise color on reset
      const palettes = [
        { hue: 25, sat: 80, light: 70 },
        { hue: 340, sat: 70, light: 72 },
        { hue: 320, sat: 65, light: 68 },
        { hue: 35, sat: 75, light: 75 },
        { hue: 15, sat: 75, light: 65 },
        { hue: 280, sat: 50, light: 75 },
        { hue: 300, sat: 60, light: 70 },
      ];
      const p = palettes[Math.floor(Math.random() * palettes.length)];
      beam.hue = p.hue;
      beam.saturation = p.sat;
      beam.lightness = p.light;
      beam.opacity = 0.32 + Math.random() * 0.2;
      return beam;
    }

    function drawBeam(ctx: CanvasRenderingContext2D, beam: Beam) {
      ctx.save();
      ctx.translate(beam.x, beam.y);
      ctx.rotate((beam.angle * Math.PI) / 180);

      const pulsingOpacity =
        beam.opacity *
        (0.8 + Math.sin(beam.pulse) * 0.2) *
        opacityMap[intensity];

      const color = `${beam.hue}, ${beam.saturation}%, ${beam.lightness}%`;
      const gradient = ctx.createLinearGradient(0, 0, 0, beam.length);

      gradient.addColorStop(0, `hsla(${color}, 0)`);
      gradient.addColorStop(0.1, `hsla(${color}, ${pulsingOpacity * 0.5})`);
      gradient.addColorStop(0.4, `hsla(${color}, ${pulsingOpacity})`);
      gradient.addColorStop(0.6, `hsla(${color}, ${pulsingOpacity})`);
      gradient.addColorStop(0.9, `hsla(${color}, ${pulsingOpacity * 0.5})`);
      gradient.addColorStop(1, `hsla(${color}, 0)`);

      ctx.fillStyle = gradient;
      ctx.fillRect(-beam.width / 2, 0, beam.width, beam.length);
      ctx.restore();
    }

    function animate() {
      if (!canvas || !ctx) return;
      const parent = canvas.parentElement;
      const w = parent?.clientWidth || window.innerWidth;
      const h = parent?.clientHeight || window.innerHeight;

      ctx.clearRect(0, 0, w, h);
      ctx.filter = "blur(35px)";

      const totalBeams = beamsRef.current.length;
      beamsRef.current.forEach((beam, index) => {
        beam.y -= beam.speed;
        beam.pulse += beam.pulseSpeed;

        if (beam.y + beam.length < -100) {
          resetBeam(beam, index, totalBeams);
        }

        drawBeam(ctx, beam);
      });

      animationFrameRef.current = requestAnimationFrame(animate);
    }

    animate();

    return () => {
      window.removeEventListener("resize", updateCanvasSize);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [intensity]);

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden",
        className
      )}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0"
        style={{ filter: "blur(15px)" }}
      />

      <motion.div
        className="absolute inset-0"
        animate={{
          opacity: [0.05, 0.15, 0.05],
        }}
        transition={{
          duration: 10,
          ease: "easeInOut",
          repeat: Number.POSITIVE_INFINITY,
        }}
        style={{
          backdropFilter: "blur(50px)",
        }}
      />

      {children && (
        <div className="relative z-10">
          {children}
        </div>
      )}
    </div>
  );
}
