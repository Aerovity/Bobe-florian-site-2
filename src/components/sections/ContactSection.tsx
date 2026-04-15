"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Mail, User } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap-config";
import InteractiveHoverButton from "@/components/ui/interactive-hover-button";
import { PROJECT_TYPES } from "@/lib/constants";
import ScrollReveal from "@/components/animations/ScrollReveal";

function ProjectTypeDropdown({
  value,
  onChange,
}: {
  value: string | null;
  onChange: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const itemsWrapRef = useRef<HTMLUListElement>(null);
  const chevronRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClickOutside = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useGSAP(
    () => {
      const chev = chevronRef.current;
      if (!chev) return;
      gsap.to(chev, {
        rotate: open ? 180 : 0,
        duration: 0.35,
        ease: "power3.out",
      });
    },
    { dependencies: [open], scope: rootRef }
  );

  useGSAP(
    () => {
      if (!open) return;
      const panel = panelRef.current;
      const items = itemsWrapRef.current?.children;
      if (!panel || !items) return;
      gsap.set(panel, {
        autoAlpha: 0,
        y: -8,
        scale: 0.97,
        transformOrigin: "50% 0%",
      });
      gsap.set(items, { autoAlpha: 0, y: -6 });
      const tl = gsap.timeline();
      tl.to(panel, {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        duration: 0.32,
        ease: "back.out(1.6)",
      }).to(
        items,
        {
          autoAlpha: 1,
          y: 0,
          stagger: 0.03,
          duration: 0.28,
          ease: "power3.out",
        },
        "-=0.18"
      );
    },
    { dependencies: [open], scope: rootRef }
  );

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`group w-full flex items-center justify-between gap-2 rounded-xl border bg-white/70 backdrop-blur-sm px-4 h-12 text-left text-sm transition-all duration-200 cursor-pointer outline-none ${
          open
            ? "border-primary/40 ring-4 ring-primary/15 shadow-[0_8px_24px_-12px_rgba(117,132,214,0.5)]"
            : "border-border hover:border-primary/30 hover:bg-white"
        }`}
      >
        <span
          className={`truncate ${
            value ? "text-foreground font-medium" : "text-muted-foreground"
          }`}
        >
          {value ?? "Sélectionner le type de projet"}
        </span>
        <ChevronDown
          ref={chevronRef}
          className={`size-4 shrink-0 transition-colors ${
            open ? "text-primary" : "text-muted-foreground"
          }`}
        />
      </button>

      {open && (
        <div
          ref={panelRef}
          role="listbox"
          className="absolute left-0 right-0 top-[calc(100%+8px)] z-40 overflow-hidden rounded-xl border border-primary/15 bg-white/95 backdrop-blur-xl shadow-[0_24px_60px_-20px_rgba(58,61,110,0.35),0_8px_24px_-12px_rgba(58,61,110,0.2)] ring-1 ring-black/[0.03]"
          style={{ willChange: "transform, opacity" }}
        >
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
          <ul ref={itemsWrapRef} className="max-h-64 overflow-y-auto py-1.5">
            {PROJECT_TYPES.map((type) => {
              const selected = value === type;
              return (
                <li key={type} role="option" aria-selected={selected}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(type);
                      setOpen(false);
                    }}
                    className={`group/item relative w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors cursor-pointer ${
                      selected
                        ? "text-primary font-semibold bg-primary/8"
                        : "text-foreground hover:bg-primary/6 hover:text-primary"
                    }`}
                  >
                    <span
                      className={`absolute left-0 top-1/2 -translate-y-1/2 w-0.5 rounded-r-full bg-primary transition-all duration-300 ${
                        selected
                          ? "h-6 opacity-100"
                          : "h-0 opacity-0 group-hover/item:h-4 group-hover/item:opacity-70"
                      }`}
                    />
                    <span className="flex-1 text-left">{type}</span>
                    {selected && <Check className="size-4 text-primary" />}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}

function FloatingField({
  label,
  icon: Icon,
  type = "text",
  value,
  onChange,
  placeholder,
  as = "input",
  rows,
}: {
  label: string;
  icon?: React.ComponentType<{ className?: string }>;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  as?: "input" | "textarea";
  rows?: number;
}) {
  const [focused, setFocused] = useState(false);
  const active = focused || value.length > 0;

  const labelBase =
    "pointer-events-none absolute left-4 text-muted-foreground transition-all duration-200";
  const labelPos = active
    ? "top-1 text-[11px] font-medium text-primary"
    : as === "textarea"
      ? "top-3 text-sm"
      : "top-1/2 -translate-y-1/2 text-sm";

  const wrapperClass = `relative rounded-xl border bg-white/70 backdrop-blur-sm transition-all duration-200 ${
    focused
      ? "border-primary/40 ring-4 ring-primary/15 shadow-[0_8px_24px_-12px_rgba(117,132,214,0.5)]"
      : "border-border hover:border-primary/30"
  }`;

  const inputClass = `w-full bg-transparent outline-none text-sm text-foreground ${
    Icon ? "pl-11" : "pl-4"
  } ${as === "textarea" ? "pt-6 pb-3 pr-4 resize-none" : "pt-5 pb-1.5 pr-4 h-12"}`;

  return (
    <div className={wrapperClass}>
      {Icon && (
        <Icon
          className={`absolute left-4 ${
            as === "textarea" ? "top-4" : "top-1/2 -translate-y-1/2"
          } size-4 transition-colors ${
            focused ? "text-primary" : "text-muted-foreground"
          }`}
        />
      )}
      <label className={`${labelBase} ${labelPos} ${Icon ? "left-11" : "left-4"}`}>
        {label}
      </label>
      {as === "input" ? (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={focused ? placeholder : ""}
          className={inputClass}
        />
      ) : (
        <textarea
          rows={rows ?? 5}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={focused ? placeholder : ""}
          className={inputClass}
        />
      )}
    </div>
  );
}

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  return (
    <section id="contact" className="relative pt-8 md:pt-10 pb-20 md:pb-28">
      <div className="max-w-2xl mx-auto px-6">
        <ScrollReveal direction="up">
          <h2 className="text-center text-sm font-semibold tracking-[0.2em] uppercase text-muted-foreground mb-4">
            Me contacter
          </h2>
          <p className="text-center text-sm text-muted-foreground mb-12 max-w-md mx-auto">
            Vous souhaitez collaborer, transmettre une requête, un projet ou
            n&apos;importe quelle autre demande présente sur le site, faites-le
            moi savoir !
          </p>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.2}>
          <div className="relative">
            <div className="relative rounded-[26px] p-[1.5px] bg-gradient-to-br from-primary/40 via-primary/10 to-primary/30">
              <div className="relative rounded-[24.5px] bg-white/85 backdrop-blur-xl overflow-hidden shadow-[0_20px_60px_-20px_rgba(58,61,110,0.35)]">
                <div className="relative p-7 md:p-9">
                  <h3
                    className="text-xl text-foreground mb-1"
                    style={{ fontFamily: "var(--font-zodiak)" }}
                  >
                    Demande de Devis
                  </h3>
                  <p className="text-xs text-muted-foreground mb-7">
                    Décrivez votre projet et recevez une estimation
                    personnalisée.
                  </p>

                  <form
                    className="space-y-4"
                    onSubmit={(e) => e.preventDefault()}
                  >
                    <FloatingField
                      label="Nom complet"
                      icon={User}
                      value={name}
                      onChange={setName}
                      placeholder="Votre nom"
                    />

                    <FloatingField
                      label="Email"
                      icon={Mail}
                      type="email"
                      value={email}
                      onChange={setEmail}
                      placeholder="votre@email.com"
                    />

                    <div>
                      <label className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-2 block pl-1">
                        Type de projet
                      </label>
                      <ProjectTypeDropdown
                        value={projectType}
                        onChange={setProjectType}
                      />
                      <p className="text-xs text-muted-foreground mt-2.5 pl-1">
                        Pour une commission d&apos;art personnalisée :{" "}
                        <a
                          href="#"
                          className="text-primary font-medium underline-offset-2 hover:underline hover:text-primary-dark transition-colors"
                        >
                          formulaire de commission
                        </a>
                      </p>
                    </div>

                    <FloatingField
                      label="Description du projet"
                      value={message}
                      onChange={setMessage}
                      placeholder="Décrivez votre projet en détail..."
                      as="textarea"
                      rows={5}
                    />

                    <div className="flex justify-center pt-2">
                      <InteractiveHoverButton
                        type="submit"
                        text="Envoyer ma demande"
                        loadingText="Envoi en cours..."
                        successText="Demande envoyée !"
                        simulate
                        className="min-w-56 h-12"
                      />
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
