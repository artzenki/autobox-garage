"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { GARAGE_CONFIG } from "@/data/garage";
import { Reveal } from "./Reveal";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="overflow-hidden border-t border-border-dark bg-dark pt-16 text-white md:pt-20">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Row 1: Top Direct Phone CTA */}
        <Reveal>
          <div className="flex flex-col justify-between gap-6 pb-14 lg:flex-row lg:items-end">
            <div>
              <p className="text-sm text-on-dark-muted">{t.footer.topPrompt}</p>
              <a
                href={GARAGE_CONFIG.contact.phoneHref}
                className="mt-2 inline-block border-b border-white/40 pb-1 text-[32px] font-medium leading-tight tracking-[-0.035em] text-white transition-all duration-200 hover:border-accent hover:text-accent sm:text-[48px]"
              >
                {GARAGE_CONFIG.contact.phoneDisplay}
              </a>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={GARAGE_CONFIG.links.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 border border-border-dark px-4 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-accent-foreground active:border-accent active:bg-accent active:text-accent-foreground"
              >
                {t.directions.getDirections}
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:-rotate-45" />
              </a>
              <a
                href={GARAGE_CONFIG.links.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 border border-border-dark px-4 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-accent-foreground active:border-accent active:bg-accent active:text-accent-foreground"
              >
                Facebook
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:-rotate-45" />
              </a>
            </div>
          </div>
        </Reveal>

        {/* Row 2: 4-Column Main Grid */}
        <Reveal delayMs={80}>
          <div className="grid grid-cols-1 gap-10 border-t border-border-dark py-14 sm:grid-cols-2 lg:grid-cols-12">
            {/* Brand Column */}
            <div className="lg:col-span-4">
              <a
                href="#"
                className="group inline-flex items-center gap-3.5 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <Image
                  src={GARAGE_CONFIG.images.logoFooter}
                  alt={`${GARAGE_CONFIG.name} logo`}
                  width={56}
                  height={54}
                  className="h-13 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
                />
                <div>
                  <span className="block text-lg font-bold leading-none tracking-[-0.03em] text-white transition-colors group-hover:text-accent">
                    Autobox
                  </span>
                  <span className="mt-0.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
                    Garage
                  </span>
                </div>
              </a>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-on-dark-muted">
                {t.footer.description}
              </p>
            </div>

            {/* Services Column */}
            <div className="lg:col-span-3">
              <h3 className="text-sm font-semibold text-white">
                {t.footer.servicesTitle}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-on-dark-muted">
                {t.services.items.slice(0, 5).map((service) => (
                  <li key={service.id}>
                    <a
                      href="#services"
                      className="inline-block transition-all duration-150 hover:translate-x-1 hover:text-white"
                    >
                      {service.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Links Column */}
            <div className="lg:col-span-2">
              <h3 className="text-sm font-semibold text-white">
                {t.footer.quickLinks}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-on-dark-muted">
                <li>
                  <a
                    href="#alignment"
                    className="inline-block transition-all duration-150 hover:translate-x-1 hover:text-white"
                  >
                    {t.nav.alignment}
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    className="inline-block transition-all duration-150 hover:translate-x-1 hover:text-white"
                  >
                    {t.nav.services}
                  </a>
                </li>
                <li>
                  <a
                    href="#towing"
                    className="inline-block transition-all duration-150 hover:translate-x-1 hover:text-white"
                  >
                    {t.nav.towing}
                  </a>
                </li>
                <li>
                  <a
                    href="#directions"
                    className="inline-block transition-all duration-150 hover:translate-x-1 hover:text-white"
                  >
                    {t.nav.directions}
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    className="inline-block transition-all duration-150 hover:translate-x-1 hover:text-white"
                  >
                    {t.nav.contact}
                  </a>
                </li>
              </ul>
            </div>

            {/* Hours Column */}
            <div className="lg:col-span-3">
              <h3 className="text-sm font-semibold text-white">
                {t.footer.hoursTitle}
              </h3>
              <div className="mt-4 divide-y divide-border-dark border-b border-border-dark text-sm">
                <div className="flex items-baseline justify-between px-2 py-2.5 -mx-2 transition-colors hover:bg-white/5">
                  <span className="text-on-dark-muted">
                    {t.directions.weekdaysLabel}
                  </span>
                  <span className="font-medium text-white">
                    {GARAGE_CONFIG.hours.weekdays}
                  </span>
                </div>
                <div className="flex items-baseline justify-between px-2 py-2.5 -mx-2 transition-colors hover:bg-white/5">
                  <span className="text-on-dark-muted">
                    {t.directions.saturdayLabel}
                  </span>
                  <span className="font-medium text-white">
                    {GARAGE_CONFIG.hours.saturday}
                  </span>
                </div>
              </div>
              <p className="mt-4 flex items-center gap-2 text-xs text-white/80">
                <span className="h-2 w-2 rounded-full bg-accent" />
                {t.footer.towingNote}
              </p>
            </div>
          </div>
        </Reveal>

        {/* Row 3: Copyright Bar */}
        <div className="flex flex-col justify-between gap-2 border-t border-border-dark py-6 pb-24 text-xs text-on-dark-muted sm:flex-row md:pb-8">
          <p>
            © 2026 {GARAGE_CONFIG.name}. {t.footer.rightsReserved}
          </p>
          <p>{GARAGE_CONFIG.address.full}</p>
        </div>
      </div>

      {/* Row 4: Rovano Signature Oversized Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden px-4 pt-2"
      >
        <p className="mx-auto max-w-[1280px] translate-y-[26%] text-[20vw] font-medium leading-[0.8] tracking-[-0.06em] text-dark-elevated sm:text-[180px] lg:text-[260px]">
          Autobox
        </p>
      </div>
    </footer>
  );
}
