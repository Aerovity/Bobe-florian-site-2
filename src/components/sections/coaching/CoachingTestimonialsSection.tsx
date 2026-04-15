"use client";

import { useRef, useCallback } from "react";
import { Card, CardContent } from "@/components/ui/card";
import InteractiveHoverButton from "@/components/ui/interactive-hover-button";
import { TESTIMONIALS } from "@/lib/constants";
import {
  FeedbackIcon,
  ClassroomIcon,
  MasteryIcon,
  StarFilledIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
} from "@/components/icons/MaterialIcons";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap-config";
import ScrollReveal from "@/components/animations/ScrollReveal";

const categoryIconMap = {
  feedback: { icon: FeedbackIcon, label: "Feedback", color: "bg-sunrise-warm/10 text-sunrise-warm" },
  classroom: { icon: ClassroomIcon, label: "Classroom", color: "bg-sunrise-pink/10 text-sunrise-pink" },
  mastery: { icon: MasteryIcon, label: "Mastery", color: "bg-sunrise-gold/10 text-sunrise-gold" },
} as const;

const ROW1_ITEMS = [...TESTIMONIALS, ...TESTIMONIALS, ...TESTIMONIALS];
const ROW2_ITEMS = [...[...TESTIMONIALS].reverse(), ...[...TESTIMONIALS].reverse(), ...[...TESTIMONIALS].reverse()];

function TestimonialCard({
  testimonial,
  index,
}: {
  testimonial: typeof TESTIMONIALS[number];
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const category = categoryIconMap[testimonial.category as keyof typeof categoryIconMap];
  const CategoryIcon = category.icon;

  const handleMouseEnter = useCallback(() => {
    if (!cardRef.current) return;
    gsap.to(cardRef.current, {
      scale: 1.05,
      rotateY: 3,
      z: 40,
      duration: 0.3,
      ease: "power2.out",
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (!cardRef.current) return;
    gsap.to(cardRef.current, {
      scale: 1,
      rotateY: 0,
      z: 0,
      duration: 0.3,
      ease: "power2.out",
    });
  }, []);

  return (
    <div
      className="flex-shrink-0 w-[300px] md:w-[340px]"
      style={{ perspective: "1000px" }}
    >
      <div
        ref={cardRef}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{ transformStyle: "preserve-3d", willChange: "transform" }}
      >
        <Card className="h-full bg-white/80 backdrop-blur-sm border border-white/40 shadow-sm hover:shadow-lg transition-all duration-300 group">
          <CardContent className="p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-lighter/30 flex items-center justify-center">
                  <span className="text-sm font-semibold text-primary">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <span
                  className="font-semibold text-primary"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {testimonial.name}
                </span>
              </div>
              <CategoryIcon size={24} className="text-primary-light" />
            </div>

            {/* Category Badge & Stars */}
            <div className="flex items-center gap-2 mb-3">
              <span
                className={`text-xs font-medium px-2.5 py-1 rounded-full ${category.color}`}
              >
                {category.label}
              </span>
              <div className="flex gap-0.5">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <StarFilledIcon
                    key={i}
                    size={14}
                    className="text-sunrise-gold"
                  />
                ))}
              </div>
            </div>

            {/* Review text */}
            <p className="text-sm text-muted-foreground leading-relaxed">
              {testimonial.text}
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function MarqueeRow({
  items,
  direction = "left",
  speed = 45,
}: {
  items: typeof TESTIMONIALS;
  direction?: "left" | "right";
  speed?: number;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useGSAP(
    () => {
      if (!trackRef.current) return;

      const track = trackRef.current;
      const totalWidth = track.scrollWidth / 3;

      if (direction === "left") {
        tweenRef.current = gsap.to(track, {
          x: -totalWidth,
          duration: speed,
          ease: "none",
          repeat: -1,
          modifiers: {
            x: gsap.utils.unitize((x: number) => {
              return parseFloat(x as unknown as string) % totalWidth;
            }),
          },
        });
      } else {
        // Start offset and scroll right
        gsap.set(track, { x: -totalWidth });
        tweenRef.current = gsap.to(track, {
          x: 0,
          duration: speed,
          ease: "none",
          repeat: -1,
          modifiers: {
            x: gsap.utils.unitize((x: number) => {
              const val = parseFloat(x as unknown as string);
              return ((val % totalWidth) + totalWidth) % totalWidth - totalWidth;
            }),
          },
        });
      }
    },
    { scope: trackRef }
  );

  const handleMouseEnter = () => {
    if (tweenRef.current) {
      gsap.to(tweenRef.current, { timeScale: 0.15, duration: 0.5 });
    }
  };

  const handleMouseLeave = () => {
    if (tweenRef.current) {
      gsap.to(tweenRef.current, { timeScale: 1, duration: 0.5 });
    }
  };

  return (
    <div
      className="relative w-full"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div ref={trackRef} className="flex gap-6 w-max">
        {items.map((testimonial, index) => (
          <TestimonialCard
            key={`${direction}-${index}`}
            testimonial={testimonial}
            index={index}
          />
        ))}
      </div>
    </div>
  );
}

export default function CoachingTestimonialsSection() {
  return (
    <section className="py-12 md:py-20 overflow-hidden relative z-[2]">

      <ScrollReveal direction="up">
        <h2 className="text-center text-sm font-semibold tracking-[0.2em] uppercase text-muted-foreground mb-4">
          Avis Clients
        </h2>
      </ScrollReveal>

      {/* Dual-row marquee */}
      <div className="space-y-6">
        <MarqueeRow items={ROW1_ITEMS} direction="left" speed={50} />
        <MarqueeRow items={ROW2_ITEMS} direction="right" speed={55} />
      </div>

      {/* See more button */}
      <div className="flex justify-center mt-10">
        <ScrollReveal direction="up" delay={0.2}>
          <InteractiveHoverButton text="Voir plus d'avis" />
        </ScrollReveal>
      </div>
    </section>
  );
}
