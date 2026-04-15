"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { COACHING_PRODUCTS } from "@/lib/constants";
import {
  FeedbackIcon,
  ClassroomIcon,
  MasteryIcon,
  StarFilledIcon,
  StarHalfIcon,
  CheckCircleIcon,
} from "@/components/icons/MaterialIcons";
import ScrollReveal from "@/components/animations/ScrollReveal";
import CoachingDetailsModal from "@/components/sections/coaching/CoachingDetailsModal";
import InteractiveHoverButton from "@/components/ui/interactive-hover-button";
import type { CoachingProductId } from "@/lib/coaching-details";

const iconMap = {
  feedback: FeedbackIcon,
  classroom: ClassroomIcon,
  mastery: MasteryIcon,
} as const;

const rectangleImageMap: Record<string, string> = {
  feedback: "/assets/coaching/feedback-rectangle.png",
  classroom: "/assets/coaching/classroom-rectangle.png",
  mastery: "/assets/coaching/mastery-rectangle.png",
};

function StarRating({
  rating,
  reviewCount,
  light = false,
}: {
  rating: number;
  reviewCount: number;
  light?: boolean;
}) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 !== 0;
  return (
    <div className="flex items-center gap-2">
      <div className="flex gap-0.5">
        {Array.from({ length: fullStars }).map((_, i) => (
          <StarFilledIcon
            key={i}
            size={18}
            className={light ? "text-white" : "text-sunrise-gold"}
          />
        ))}
        {hasHalf && (
          <StarHalfIcon
            size={18}
            className={light ? "text-white" : "text-sunrise-gold"}
          />
        )}
      </div>
      <span
        className={`text-sm font-medium ${light ? "text-white/70" : "text-muted-foreground"}`}
      >
        {reviewCount} avis
      </span>
    </div>
  );
}

function ProductImage({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const { left, top, width, height } =
      containerRef.current.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) / 40;
    const y = (e.clientY - top - height / 2) / 40;
    containerRef.current.style.transform = `rotateY(${x}deg) rotateX(${-y}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleMouseLeave = () => {
    if (!containerRef.current) return;
    containerRef.current.style.transform = `rotateY(0deg) rotateX(0deg) scale3d(1, 1, 1)`;
  };

  return (
    <div
      style={{ perspective: "1000px" }}
      className="w-full"
    >
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative w-full transition-transform duration-200 ease-linear"
        style={{ transformStyle: "preserve-3d" }}
      >
        <Image
          src={src}
          alt={alt}
          width={1400}
          height={1050}
          className="object-contain w-full h-auto drop-shadow-2xl scale-105 lg:scale-115"
          quality={100}
          priority
          sizes="(max-width: 1024px) 100vw, 60vw"
        />
      </div>
    </div>
  );
}

function InclusCard({
  productId,
  includes,
}: {
  productId: string;
  includes: string[];
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const { left, top, width, height } =
      cardRef.current.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) / 50;
    const y = (e.clientY - top - height / 2) / 50;
    cardRef.current.style.transform = `rotateY(${x}deg) rotateX(${-y}deg)`;
    if (contentRef.current) {
      contentRef.current.style.transform = `translateZ(20px)`;
    }
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = `rotateY(0deg) rotateX(0deg)`;
    if (contentRef.current) {
      contentRef.current.style.transform = `translateZ(0px)`;
    }
  };

  return (
    <div style={{ perspective: "800px" }}>
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative rounded-2xl p-5 overflow-hidden transition-transform duration-200 ease-linear cursor-default"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Rectangle image background */}
        <Image
          src={rectangleImageMap[productId]}
          alt=""
          fill
          className="object-cover"
          quality={100}
        />
        <div className="absolute inset-0 bg-black/40 rounded-2xl" />
        <div
          ref={contentRef}
          className="relative z-10 transition-transform duration-200 ease-linear"
          style={{ transformStyle: "preserve-3d" }}
        >
          <p className="text-sm mb-3 text-white/80">Inclus :</p>
          <ul className="space-y-2">
            {includes.map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircleIcon
                  size={18}
                  className="mt-0.5 flex-shrink-0 text-white/70"
                />
                <span className="text-sm text-white/70">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function ProductBlock({
  product,
  index,
  onLearnMore,
}: {
  product: (typeof COACHING_PRODUCTS)[number];
  index: number;
  onLearnMore: () => void;
}) {
  const blockRef = useRef<HTMLDivElement>(null);
  const Icon = iconMap[product.id];
  const isImageLeft = product.imagePosition === "left";
  const textColor = "text-white";
  const subTextColor = "text-white/70";

  const content = (
    <ScrollReveal
      direction={isImageLeft ? "right" : "left"}
      className="flex flex-col gap-5"
    >
      {/* Title */}
      <div className="flex items-center gap-3">
        <Icon size={32} className={textColor} />
        <h2
          className={`text-3xl md:text-4xl font-normal ${textColor}`}
          style={{ fontFamily: "var(--font-zodiak)" }}
        >
          {product.title}
        </h2>
      </div>

      {/* Description */}
      <p className={`text-sm md:text-base ${subTextColor} leading-relaxed`}>
        {product.description}
      </p>

      {/* Includes checklist — 3D tilt card with levitating text */}
      <InclusCard productId={product.id} includes={product.includes} />

      {/* Progress text */}
      {product.progressText && (
        <p className={`text-sm ${subTextColor} italic leading-relaxed`}>
          {product.progressText}
        </p>
      )}

      {product.footnote && (
        <p
          className="text-xs text-white/50"
        >
          {product.footnote}
        </p>
      )}

      {/* Stars */}
      <StarRating
        rating={product.rating}
        reviewCount={product.reviewCount}
        light
      />

      {/* Buttons */}
      <div className="flex flex-wrap gap-3">
        <InteractiveHoverButton text="Rejoindre" />
        <Button
          variant="outline"
          onClick={onLearnMore}
          className="rounded-full px-8 py-5 font-semibold text-sm border-2 border-white text-white hover:bg-white/10 bg-transparent cursor-pointer"
        >
          En savoir plus
        </Button>
      </div>
    </ScrollReveal>
  );

  const image = (
    <ScrollReveal direction={isImageLeft ? "left" : "right"} delay={0.2}>
      <ProductImage
        src={product.previewImage}
        alt={`${product.title} - Preview`}
      />
    </ScrollReveal>
  );

  const blockContent = (
    <div
      ref={blockRef}
      className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center"
    >
      {isImageLeft ? (
        <>
          <div className="lg:order-first order-last">{image}</div>
          <div>{content}</div>
        </>
      ) : (
        <>
          <div>{content}</div>
          <div>{image}</div>
        </>
      )}
    </div>
  );

  return (
    <div className="relative py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-6">{blockContent}</div>
    </div>
  );
}

export default function CoachingProductsSection() {
  const [openProductId, setOpenProductId] = useState<CoachingProductId | null>(
    null
  );

  return (
    <section className="relative overflow-visible z-[2]">
      {COACHING_PRODUCTS.map((product, index) => (
        <ProductBlock
          key={product.id}
          product={product}
          index={index}
          onLearnMore={() => setOpenProductId(product.id as CoachingProductId)}
        />
      ))}

      <CoachingDetailsModal
        open={openProductId !== null}
        onOpenChange={(o) => {
          if (!o) setOpenProductId(null);
        }}
        productId={openProductId}
      />
    </section>
  );
}
