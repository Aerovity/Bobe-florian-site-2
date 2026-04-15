"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap-config";

interface Props {
  paragraphs: string[];
  className?: string;
  paragraphClassName?: string;
  stagger?: number;
  paragraphGap?: number;
  start?: string;
}

export default function TypewriterParagraphs({
  paragraphs,
  className = "",
  paragraphClassName = "",
  stagger = 0.012,
  paragraphGap = 0.25,
  start = "top 80%",
}: Props) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const reduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const paragraphEls = Array.from(
        root.querySelectorAll<HTMLElement>("[data-tw-paragraph]")
      );

      if (reduced) {
        paragraphEls.forEach((p) => {
          gsap.set(p.querySelectorAll("[data-tw-char]"), { autoAlpha: 1 });
        });
        return;
      }

      paragraphEls.forEach((p) => {
        gsap.set(p.querySelectorAll("[data-tw-char]"), { autoAlpha: 0 });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start,
          once: true,
        },
      });

      paragraphEls.forEach((p, i) => {
        const chars = p.querySelectorAll("[data-tw-char]");
        tl.to(
          chars,
          {
            autoAlpha: 1,
            duration: 0.01,
            stagger,
            ease: "none",
          },
          i === 0 ? 0 : `+=${paragraphGap}`
        );
      });
    },
    { scope: rootRef, dependencies: [paragraphs.join("|")] }
  );

  return (
    <div ref={rootRef} className={className}>
      {paragraphs.map((text, pi) => (
        <p key={pi} data-tw-paragraph className={paragraphClassName}>
          {Array.from(text).map((ch, ci) => (
            <span
              key={ci}
              data-tw-char
              style={{
                display: ch === " " ? "inline" : "inline-block",
                whiteSpace: "pre",
              }}
            >
              {ch}
            </span>
          ))}
        </p>
      ))}
    </div>
  );
}
