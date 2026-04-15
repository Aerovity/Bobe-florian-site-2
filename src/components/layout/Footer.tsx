import Image from "next/image";
import { Separator } from "@/components/ui/separator";
import { FOOTER_LINKS } from "@/lib/constants";
import {
  InstagramIcon,
  DiscordIcon,
  YouTubeIcon,
  TwitchIcon,
  TikTokIcon,
  XIcon,
} from "@/components/icons/SocialIcons";

const footerSocialIcons = [
  { Icon: YouTubeIcon, href: "#" },
  { Icon: InstagramIcon, href: "#" },
  { Icon: DiscordIcon, href: "#" },
  { Icon: TwitchIcon, href: "#" },
  { Icon: TikTokIcon, href: "#" },
  { Icon: XIcon, href: "#" },
];

export default function Footer() {
  return (
    <footer className="relative bg-[#7584d6] text-white">
      {/* Background image overlay */}
      <Image
        src="/assets/footer/background.webp"
        alt=""
        fill
        className="object-cover opacity-30 mix-blend-overlay"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr_1fr_1fr] gap-10 mb-12">
          {/* Logo & Social */}
          <div>
            <Image
              src="/assets/footer/logo.webp"
              alt="BOBE Florian"
              width={200}
              height={100}
              className="h-20 w-auto mb-2 object-contain"
            />
            <div className="flex items-center gap-3">
              {footerSocialIcons.map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="text-white/60 hover:text-white transition-colors"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-xs font-semibold tracking-wider uppercase text-white/70 mb-4">
                {title}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-white/50 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="bg-white/10 mb-6" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            &copy; 2026, BOBE Florian. Tous droits réservés.
          </p>
          <div className="flex items-center gap-3">
            {["mastercard", "paypal", "stripe", "visa"].map((method) => (
              <Image
                key={method}
                src={`/assets/footer/${method}.webp`}
                alt={method}
                width={40}
                height={25}
                className="h-6 w-auto object-contain opacity-80"
              />
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
