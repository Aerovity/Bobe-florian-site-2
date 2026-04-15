"use client";

import { BeamsBackground } from "@/components/ui/beams-background";

export default function SunriseBeamsWrapper() {
  return (
    <div
      className="absolute top-0 left-0 right-0 h-[800px] pointer-events-none z-[1]"
      style={{
        maskImage:
          "linear-gradient(to bottom, black 0%, black 40%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to bottom, black 0%, black 40%, transparent 100%)",
      }}
    >
      <BeamsBackground
        intensity="strong"
        className="h-full bg-transparent"
      />
    </div>
  );
}
