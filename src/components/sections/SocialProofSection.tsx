"use client";

import { SOCIAL_STATS } from "@/lib/constants";
import { CoachIcon, CommunityIcon, StarIcon } from "@/components/icons/MaterialIcons";
import CountUp from "@/components/animations/CountUp";
import ScrollReveal from "@/components/animations/ScrollReveal";

const iconMap = {
  eleves: CoachIcon,
  discord: CommunityIcon,
  avis: StarIcon,
} as const;

export default function SocialProofSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-5xl mx-auto px-6">
        <ScrollReveal direction="up" stagger={0.15}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {SOCIAL_STATS.map((stat) => {
              const Icon = iconMap[stat.icon];
              return (
                <div key={stat.label} className="flex flex-col items-center text-center gap-3">
                  <Icon className="text-primary" size={40} />
                  <div className="text-3xl md:text-4xl font-bold text-primary">
                    <CountUp
                      target={stat.value}
                      suffix={stat.suffix}
                      decimals={stat.decimals || 0}
                    />
                  </div>
                  <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
