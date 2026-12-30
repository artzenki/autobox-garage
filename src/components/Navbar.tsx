"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { GARAGE_CONFIG } from "@/data/garage";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Navbar() {
  const { t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: "#services", label: t.nav.services },
    { href: "#alignment", label: t.nav.alignment },
    { href: "#towing", label: t.nav.towing },
    { href: "#directions", label: t.nav.directions },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-concrete/95 backdrop-blur-sm">
      <div className="mx-auto flex h-20 max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-8 lg:h-24">
        {/* Brand Logo */}
        <a
          href="#"
          className="group flex shrink-0 items-center gap-3 transition-transform duration-200 hover:-translate-y-0.5 focus:outline-none"
          aria-label={GARAGE_CONFIG.name}
        >
          <Image
            src={GARAGE_CONFIG.images.logo}
            alt={`${GARAGE_CONFIG.name} logo`}
            width={52}
            height={50}
            priority
            className="h-11 w-auto object-contain transition-transform duration-200 group-hover:scale-105 lg:h-12"
          />
          <div className="hidden sm:block">
            <span className="block text-lg font-bold leading-none tracking-[-0.03em] text-foreground transition-colors group-hover:text-accent">
              Autobox
            </span>
            <span className="mt-0.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
              Garage
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label="Primary navigation"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative px-3.5 py-2 text-[15px] font-medium tracking-[-0.01em] text-foreground transition-colors duration-200 hover:text-accent after:absolute after:inset-x-3.5 after:bottom-0 after:h-[2px] after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-3 sm:gap-4">
          <LanguageSwitcher />

          <a
            href={GARAGE_CONFIG.contact.phoneHref}
            className="group hidden text-right transition-colors xl:block"
          >
            <span className="block text-xs text-muted transition-colors group-hover:text-accent">
              {t.nav.callCaption}
            </span>
            <span className="block text-[15px] font-semibold tracking-[-0.01em] text-foreground transition-colors group-hover:text-accent">
              {GARAGE_CONFIG.contact.phoneDisplay}
            </span>
          </a>

          <a
            href={GARAGE_CONFIG.contact.phoneHref}
            className="group hidden h-12 items-center gap-2 bg-accent px-5 text-[15px] font-semibold tracking-[-0.01em] text-accent-foreground transition-all duration-200 hover:-translate-y-0.5 hover:bg-foreground hover:text-background active:bg-foreground active:text-background md:inline-flex"
          >
            {t.nav.callNow}
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:-rotate-45" />
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center border border-border bg-background text-foreground transition-colors hover:border-border-strong hover:bg-foreground hover:text-background lg:hidden cursor-pointer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-border bg-background px-5 py-5 sm:px-8 lg:hidden">
          <nav className="flex flex-col divide-y divide-border">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-3.5 text-base font-medium text-foreground transition-all duration-150 hover:pl-2 hover:text-accent"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 pt-2">
            <a
              href={GARAGE_CONFIG.contact.phoneHref}
              className="group inline-flex h-12 w-full items-center justify-center gap-2 bg-accent px-5 text-[15px] font-semibold text-accent-foreground transition-colors hover:bg-foreground hover:text-background active:bg-foreground active:text-background"
            >
              {t.nav.callNow} · {GARAGE_CONFIG.contact.phoneDisplay}
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:-rotate-45" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
