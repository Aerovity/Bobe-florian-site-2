"use client";

import { SOCIAL_LINKS } from "@/lib/constants";
import { SocialTooltip, type SocialItem } from "@/components/ui/social-media";
import ScrollReveal from "@/components/animations/ScrollReveal";

const SOCIAL_META: Record<
  string,
  { color: string; svgUrl: string; tooltip: string }
> = {
  instagram: {
    color: "#E4405F",
    svgUrl: "https://cdn.simpleicons.org/instagram",
    tooltip: "Instagram",
  },
  x: {
    color: "#0F1419",
    svgUrl: "https://cdn.simpleicons.org/x",
    tooltip: "X (Twitter)",
  },
  twitch: {
    color: "#9146FF",
    svgUrl: "https://cdn.simpleicons.org/twitch",
    tooltip: "Twitch",
  },
  tiktok: {
    color: "#FE2C55",
    svgUrl: "https://cdn.simpleicons.org/tiktok",
    tooltip: "TikTok",
  },
  discord: {
    color: "#5865F2",
    svgUrl: "https://cdn.simpleicons.org/discord",
    tooltip: "Discord",
  },
  youtube: {
    color: "#FF0000",
    svgUrl: "https://cdn.simpleicons.org/youtube",
    tooltip: "YouTube",
  },
};

export default function SocialNetworks() {
  const items: SocialItem[] = SOCIAL_LINKS.map((link) => {
    const meta = SOCIAL_META[link.icon];
    return {
      href: link.href,
      ariaLabel: link.label,
      tooltip: meta?.tooltip ?? link.label,
      svgUrl: meta?.svgUrl ?? "",
      color: meta?.color ?? "#7584d6",
    };
  });

  return (
    <section className="pt-16 md:pt-24 pb-8 md:pb-10">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal direction="up">
          <h2 className="text-center text-sm font-semibold tracking-[0.2em] uppercase text-muted-foreground mb-4">
            Mes réseaux
          </h2>
        </ScrollReveal>

        <div className="max-w-2xl mx-auto mt-12">
          <ScrollReveal direction="up">
            <p className="text-sm text-muted-foreground leading-relaxed mb-10 text-center">
              Mes réseaux les plus actifs sont présents ci-dessous. Vous pouvez
              aussi retrouver mon Discord communautaire et ma chaîne YouTube.
            </p>

            <SocialTooltip items={items} className="gap-5" />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
