"use client";

import { useEffect, useRef } from "react";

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
  const palettes = [
    { hue: 25, sat: 90, light: 70 },   // warm orange
    { hue: 35, sat: 85, light: 75 },   // golden
    { hue: 340, sat: 75, light: 72 },  // soft pink
    { hue: 15, sat: 85, light: 65 },   // deep orange
    { hue: 280, sat: 55, light: 72 },  // soft purple
    { hue: 320, sat: 70, light: 68 },  // rose
    { hue: 45, sat: 85, light: 78 },   // light gold
  ];
  const p = palettes[Math.floor(Math.random() * palettes.length)];

  return {
    x: Math.random() * width * 1.5 - width * 0.25,
    y: Math.random() * height * 1.5 - height * 0.25,
    width: 60 + Math.random() * 120,
    length: height * 2.5,
    angle: -35 + Math.random() * 15,
    speed: 0.4 + Math.random() * 0.8,
    opacity: 0.15 + Math.random() * 0.15,
    hue: p.hue,
    saturation: p.sat,
    lightness: p.light,
    pulse: Math.random() * Math.PI * 2,
    pulseSpeed: 0.015 + Math.random() * 0.025,
  };
}

export default function SunriseBeams({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const beamsRef = useRef<Beam[]>([]);
  const animationFrameRef = useRef<number>(0);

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

      beamsRef.current = Array.from({ length: 18 }, () =>
        createBeam(w, h)
      );
    };

    updateCanvasSize();
    window.addEventListener("resize", updateCanvasSize);

    function resetBeam(beam: Beam, index: number) {
      const parent = canvas!.parentElement;
      const w = parent?.clientWidth || window.innerWidth;
      const h = parent?.clientHeight || window.innerHeight;

      const column = index % 3;
      const spacing = w / 3;

      beam.y = h + 100;
      beam.x = column * spacing + spacing / 2 + (Math.random() - 0.5) * spacing * 0.5;
      beam.width = 60 + Math.random() * 120;
      beam.speed = 0.4 + Math.random() * 0.7;
      beam.opacity = 0.15 + Math.random() * 0.15;
      return beam;
    }

    function drawBeam(ctx: CanvasRenderingContext2D, beam: Beam) {
      ctx.save();
      ctx.translate(beam.x, beam.y);
      ctx.rotate((beam.angle * Math.PI) / 180);

      const pulsingOpacity = beam.opacity * (0.8 + Math.sin(beam.pulse) * 0.2);
      const color = `${beam.hue}, ${beam.saturation}%, ${beam.lightness}%`;

      const gradient = ctx.createLinearGradient(0, 0, 0, beam.length);
      gradient.addColorStop(0, `hsla(${color}, 0)`);
      gradient.addColorStop(0.1, `hsla(${color}, ${pulsingOpacity * 0.5})`);
      gradient.addColorStop(0.35, `hsla(${color}, ${pulsingOpacity})`);
      gradient.addColorStop(0.65, `hsla(${color}, ${pulsingOpacity})`);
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
      ctx.filter = "blur(30px)";

      beamsRef.current.forEach((beam, index) => {
        beam.y -= beam.speed;
        beam.pulse += beam.pulseSpeed;

        if (beam.y + beam.length < -100) {
          resetBeam(beam, index);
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
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 pointer-events-none ${className}`}
      style={{ filter: "blur(15px)" }}
    />
  );
}
