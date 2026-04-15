"use client";

import Image from "next/image";
import { NAV_LINKS } from "@/lib/constants";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { FlagFR, FlagEN } from "@/components/icons/FlagIcons";
import { useState } from "react";

export default function Navbar() {
  const [lang, setLang] = useState<"fr" | "en">("fr");

  const toggleLang = () => setLang((l) => (l === "fr" ? "en" : "fr"));

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 pt-3">
      <div className="max-w-5xl mx-auto glass-solid rounded-full px-6 h-14 flex items-center justify-between shadow-md">
        {/* Logo */}
        <a href="/" className="flex-shrink-0">
          <Image
            src="/assets/header/logo.webp"
            alt="BOBE Florian"
            width={40}
            height={40}
            className="w-9 h-9 object-contain"
          />
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium transition-colors hover:text-primary text-foreground"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Language Toggle */}
        <div className="hidden md:flex items-center gap-2">
          <button
            onClick={toggleLang}
            className="flex items-center gap-2 hover:scale-105 transition-transform"
            aria-label={`Switch to ${lang === "fr" ? "English" : "Français"}`}
          >
            {lang === "fr" ? <FlagFR /> : <FlagEN />}
          </button>
        </div>

        {/* Mobile Menu */}
        <Sheet>
          <SheetTrigger asChild>
            <button className="md:hidden p-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="w-72 bg-white">
            <div className="flex flex-col gap-6 mt-8">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-lg font-medium text-foreground hover:text-primary transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <button
                onClick={toggleLang}
                className="flex items-center gap-3 mt-4"
              >
                {lang === "fr" ? <FlagFR /> : <FlagEN />}
                <span className="text-sm text-muted-foreground">
                  {lang === "fr" ? "Français" : "English"}
                </span>
              </button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
}
