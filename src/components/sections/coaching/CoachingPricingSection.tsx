"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap-config";
import { Card, CardContent } from "@/components/ui/card";
import InteractiveHoverButton from "@/components/ui/interactive-hover-button";
import { COACHING_PRICING } from "@/lib/constants";
import {
  FeedbackIcon,
  ClassroomIcon,
  MasteryIcon,
} from "@/components/icons/MaterialIcons";
import ScrollReveal from "@/components/animations/ScrollReveal";
import CountUp from "@/components/animations/CountUp";

const iconMap = {
  feedback: FeedbackIcon,
  classroom: ClassroomIcon,
  mastery: MasteryIcon,
} as const;

function PricingCard({ plan }: { plan: (typeof COACHING_PRICING)[number] }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const Icon = iconMap[plan.id];

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const hasHover = window.matchMedia("(hover: hover)").matches;
    if (!hasHover) return;

    const xTo = gsap.quickTo(card, "rotateY", {
      duration: 0.5,
      ease: "power2.out",
    });
    const yTo = gsap.quickTo(card, "rotateX", {
      duration: 0.5,
      ease: "power2.out",
    });
    const scaleTo = gsap.quickTo(card, "scale", {
      duration: 0.3,
      ease: "power2.out",
    });

    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const normalizedX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const normalizedY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      xTo(normalizedX * 4);
      yTo(-normalizedY * 4);
    };

    const handleMouseEnter = () => scaleTo(1.03);
    const handleMouseLeave = () => {
      xTo(0);
      yTo(0);
      scaleTo(1);
    };

    card.addEventListener("mousemove", handleMouseMove);
    card.addEventListener("mouseenter", handleMouseEnter);
    card.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      card.removeEventListener("mousemove", handleMouseMove);
      card.removeEventListener("mouseenter", handleMouseEnter);
      card.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  // Pad features to max length so all cards are same height
  const maxFeatures = 6;
  const paddedFeatures = [
    ...plan.features,
    ...Array(maxFeatures - plan.features.length).fill(""),
  ];

  const isClassroom = plan.id === "classroom";

  const cardInner = (
    <Card className="h-full bg-white/80 backdrop-blur-sm border border-white/40 shadow-sm hover:shadow-xl transition-shadow rounded-2xl overflow-hidden">
      <CardContent className="p-6 md:p-8 flex flex-col h-full min-h-[420px]">
            {/* Header */}
            <div className="flex items-center gap-3 mb-5">
              <h3
                className="text-xl font-bold text-primary"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {plan.name}
              </h3>
              <Icon size={24} className="text-primary-light" />
            </div>

            {/* Features */}
            <ul className="space-y-2 mb-6 flex-1">
              {paddedFeatures.map((feature, i) => (
                <li
                  key={i}
                  className={`flex items-start gap-2 ${!feature ? "invisible" : ""}`}
                >
                  <span className="text-primary mt-0.5">•</span>
                  <span className="text-sm text-muted-foreground">
                    {feature || "placeholder"}
                  </span>
                </li>
              ))}
            </ul>

            {/* Price */}
            <div className="mb-5">
              {plan.startsAt && (
                <p className="text-xs text-muted-foreground mb-1">
                  A partir de
                </p>
              )}
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-bold text-primary">
                  €<CountUp target={plan.price} duration={2} />
                </span>
                <span className="text-sm text-muted-foreground font-medium">
                  /{plan.period}
                </span>
              </div>
            </div>

            {/* CTA */}
            <div className="mb-4 flex justify-center">
              <InteractiveHoverButton
                text="Rejoindre"
                className="w-full min-w-0"
              />
            </div>

            {/* Availability */}
            <p className="text-xs text-center text-muted-foreground">
              Places disponible : {plan.availableSlots}
            </p>
          </CardContent>
        </Card>
  );

  return (
    <div style={{ perspective: "600px" }} className="h-full">
      <div
        ref={cardRef}
        className="h-full"
        style={{ transformStyle: "preserve-3d", willChange: "transform" }}
      >
        {isClassroom ? (
          <div className="relative animated-outline-wrap h-full">
            <div
              className="absolute inset-[-8px] rounded-[22px] pointer-events-none opacity-50"
              style={{
                background:
                  "conic-gradient(from var(--outline-angle, 0deg), #7584d6, #b3c0ea, #d694c0, #94a3e0, #7584d6)",
                mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                maskComposite: "exclude",
                WebkitMaskComposite: "xor",
                padding: "2px",
              }}
            />
            {cardInner}
          </div>
        ) : (
          cardInner
        )}
      </div>
    </div>
  );
}

export default function CoachingPricingSection() {
  return (
    <section className="py-12 md:py-20 relative overflow-hidden z-[2]">

      <div className="max-w-5xl mx-auto px-6 relative">
        {/* Header */}
        <ScrollReveal direction="up">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold tracking-[0.2em] uppercase text-white/70 mb-3">
              Plans &amp; Tarifs
            </p>
            <h2
              className="text-3xl md:text-4xl font-bold text-white mb-3"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Choisissez votre formule
            </h2>
            <p className="text-sm text-white/70">
              Comment souhaitez-vous progresser ?
            </p>
          </div>
        </ScrollReveal>

        {/* Pricing Cards - equal height */}
        <ScrollReveal direction="up" stagger={0.15}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 items-stretch">
            {COACHING_PRICING.map((plan) => (
              <PricingCard key={plan.id} plan={plan} />
            ))}
          </div>
        </ScrollReveal>

        {/* Payment Methods */}
        <ScrollReveal direction="up" delay={0.3}>
          <div className="flex items-center justify-center gap-4">
            {["mastercard", "visa", "stripe", "paypal"].map((method) => (
              <Image
                key={method}
                src={`/assets/footer/${method}.webp`}
                alt={method}
                width={40}
                height={25}
                className="h-6 w-auto object-contain opacity-70 hover:opacity-100 transition-opacity"
              />
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
